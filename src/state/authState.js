import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist({
  key: "authPersist",          // key in localStorage
  storage: localStorage,
});

export const authAtom = atom({
  key: "authAtom",
  default: {
    token: null,
    user: null,
  },
  effects_UNSTABLE: [persistAtom],
});
