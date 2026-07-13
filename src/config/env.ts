import Constants from 'expo-constants';

interface EnvConfig {
  APP_ENV: string;
  URL_SOCKET: string;
}

const getEnvVars = (): EnvConfig => {
  const extra = Constants.expoConfig?.extra;
  return {
    APP_ENV: extra?.APP_ENV ?? '',
    URL_SOCKET: extra?.URL_SOCKET ?? '',
  };
};

export const ENV = getEnvVars();
