import { API_ROUTES, client } from '@/api';
import type { Profile, RegisterResponse } from '@/interfaces/profile.interface';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

const PROFILE_STORE_KEY = 'profile-store';

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<Profile>();

  const initialValue = localStorage.getItem(PROFILE_STORE_KEY);
  if (initialValue && initialValue != 'undefined') {
    profile.value = JSON.parse(initialValue);
  }

  function setProfile(newProfile: Profile) {
    profile.value = newProfile;
    localStorage.setItem(PROFILE_STORE_KEY, JSON.stringify(newProfile));
  }

  function clearProfile() {
    profile.value = undefined;
    localStorage.localStorage.removeItem(PROFILE_STORE_KEY);
  }

  const getProfile = computed(() => profile.value);

  async function register(username: string, email: string, password: string) {
    const { data } = await client().post<RegisterResponse>(API_ROUTES.auth.register, {
      username,
      email,
      password,
    });
    console.log(data.message);
    if (data.status == 'success') {
      setProfile(data.data.profile);
    }
  }

  return { getProfile, register, setProfile, clearProfile };
});
