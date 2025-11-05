import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CameraStore {
  active: boolean;
  hasPermission: boolean;
  setPermission: (permission: boolean) => void; 
  setActive: (status: boolean) => void;
}

const useCameraStore = create<CameraStore>()(
  persist(
    (set) => ({
      active: true,
      hasPermission: false,
      setPermission: (permission) => {
        set({
          hasPermission: permission,
        });
      },
      setActive: (active) => {
        set({
          active: active,
        });
      },
    }),
    {
      name: "camera-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useCameraStore;
