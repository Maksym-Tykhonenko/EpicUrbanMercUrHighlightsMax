import React, { createContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserState = Record<string, unknown> | null;

interface IUserContext {
  user: UserState;
  updateUser: (user: UserState) => Promise<void>;
  resetUser: () => Promise<void>;
}

export const UserContext = createContext<IUserContext>({
  user: null,
  updateUser: async () => {},
  resetUser: async () => {},
});

type Props = { children: ReactNode };

export function UserProvider(props: Props) {
  const [user, setUser] = useState<UserState>(null);

  // load user from storage on mount
  useEffect(() => {
    let cancelled = false;
    const fetchUser = async () => {
      try {
        const raw = await AsyncStorage.getItem('currentUser');
        if (!cancelled && raw) setUser(JSON.parse(raw));
      } catch (err) {
        if (__DEV__) console.warn('UserContext: load error', err);
      }
    };
    fetchUser();
    return () => { cancelled = true; };
  }, []);

  // save user to storage whenever it changes
  const persistUser = async (data: UserState) => {
    setUser(data);
    try {
      if (data) {
        await AsyncStorage.setItem('currentUser', JSON.stringify(data));
      } else {
        await AsyncStorage.removeItem('currentUser');
      }
    } catch (err) {
      if (__DEV__) console.warn('UserContext: save error', err);
    }
  };

  // update user
  const updateUser = async (userObj: UserState) => {
    await persistUser(userObj);
  };

  // reset user
  const resetUser = async () => {
    await persistUser(null);
  };

  const ctx = useMemo(() => ({
    user,
    updateUser,
    resetUser,
  }), [user]);

  return (
    <UserContext.Provider value={ctx}>
      {props.children}
    </UserContext.Provider>
  );
}
