import mqtt from 'mqtt';

export const BROKERS = [
  { name: '主伺服器', url: 'wss://broker.emqx.io:8084/mqtt' },
  { name: '備援伺服器', url: 'wss://broker.hivemq.com:8884/mqtt' }
];

const TOPIC_PREFIX = 'cnpt-geo-2026';

export function getStateTopic(pin) {
  return `${TOPIC_PREFIX}/r/${pin}/state`;
}

export function getClientTopic(pin) {
  return `${TOPIC_PREFIX}/r/${pin}/c2h`;
}

export function createMqttClient({
  brokerIndex = 0,
  clientIdPrefix = 'geo',
  onConnect,
  onDisconnect,
  onError,
  onMessage
}) {
  const broker = BROKERS[brokerIndex] || BROKERS[0];
  const clientId = `${clientIdPrefix}-${Math.random().toString(36).slice(2, 10)}`;

  const client = mqtt.connect(broker.url, {
    clientId,
    clean: true,
    connectTimeout: 8000,
    reconnectPeriod: 2000,
    keepalive: 30
  });

  client.on('connect', () => {
    onConnect?.();
  });

  client.on('reconnect', () => {
    onDisconnect?.();
  });

  client.on('close', () => {
    onDisconnect?.();
  });

  client.on('offline', () => {
    onDisconnect?.();
  });

  client.on('error', (err) => {
    onError?.(err);
  });

  client.on('message', (topic, payload) => {
    try {
      const text = typeof payload === 'string' ? payload : new TextDecoder().decode(payload);
      const data = JSON.parse(text);
      onMessage?.(topic, data);
    } catch {
      // 忽略格式不正確的訊息
    }
  });

  const subscribe = (topic, opts = { qos: 1 }) => {
    try {
      client.subscribe(topic, opts);
    } catch {
      // 忽略訂閱失敗
    }
  };

  const publishJson = (topic, data, opts = { qos: 1, retain: false }) => {
    try {
      if (!client.connected) return false;
      client.publish(topic, JSON.stringify(data), opts);
      return true;
    } catch {
      return false;
    }
  };

  const end = () => {
    try {
      client.end(true);
    } catch {
      // 忽略關閉失敗
    }
  };

  return { client, subscribe, publishJson, end };
}
