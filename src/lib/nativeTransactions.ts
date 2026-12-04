import { registerPlugin } from '@capacitor/core';

interface NativeTransactionsPlugin {
  setAuthSession(options: {
    supabaseUrl: string;
    publishableKey: string;
    accessToken: string;
    refreshToken: string;
    userId: string;
  }): Promise<void>;

  clearAuthSession(): Promise<void>;

  getAuthSession(): Promise<{
    accessToken: string;
    refreshToken: string;
  } | null>;
}

export const NativeTransactions =
  registerPlugin<NativeTransactionsPlugin>('SpendwiseTransactions');

export const isNativeAndroid = () =>
  /android/i.test(navigator.userAgent)
  && !!(window as Window & { Capacitor?: unknown }).Capacitor;
