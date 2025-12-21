import { API_ROUTES, client } from '@/api';
import type { LoginResponse } from '@/interfaces/auth.interface';
import type { Profile } from '@/interfaces/profile.interface';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

const TOKEN_STORE_KEY = 'token-store';
const PROFILE_STORE_KEY = 'profile-store';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string>();

  const initialValue = localStorage.getItem(TOKEN_STORE_KEY);
  if (initialValue) {
    token.value = initialValue;
  }

  function setToken(newToken: string) {
    token.value = newToken;
    localStorage.setItem(TOKEN_STORE_KEY, newToken);
  }

  function clearToken() {
    token.value = undefined;
    localStorage.removeItem(TOKEN_STORE_KEY);
    localStorage.removeItem(PROFILE_STORE_KEY);
  }

  const getToken = computed(() => token.value);

  function setProfile(profile: Profile) {
    localStorage.setItem(PROFILE_STORE_KEY, JSON.stringify(profile));
  }

  async function login(username: string, password: string) {
    const { data } = await client().post<LoginResponse>(API_ROUTES.auth.login, {
      username,
      password,
    });
    // console.log(data);
    setToken(data.data.token);
    setProfile(data.data.user);
  }

  return { getToken, login, setToken, clearToken };
});
