import NetInfo from '@react-native-community/netinfo';

export const subscribeToNetwork = (callback: (online: boolean) => void) => {
  return NetInfo.addEventListener(state => {
    const isOnline =
      Boolean(state.isConnected) &&
      Boolean(state.isInternetReachable);

    callback(isOnline);
  });
};
