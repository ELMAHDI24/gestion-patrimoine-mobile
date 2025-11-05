import { BASE_URL } from "@/constants/Connection";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Router } from "expo-router";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface Produit {
  iD_Equipement: null | string;
  designation: null | string;
  type: null | string;
  modele: null | string;
  numero_Serie: null | string;
  marque: null | string;
  accessoires: null | string;
  emplacement: null | string;
  date_Acquisition: null | string;
  date_Mise_En_Marche: null | string;
  statut: null | string;
  raison_Sociale_Fournisseur: null | string;
  garantie_Remaining: null | string;
  date_Maintenance_Prev: null | string;
  num_Contrat_Maintenance: null | string;
}
interface LoginStore {
  isLoggedIn: boolean;
  isLoadingProduct: boolean;
  profile: {
    id: number | null;
    login: string | null;
    username: string | null;
    lastname: string | null;
    firstname: string | null;
    role: string | null;
  };
  isLoading: boolean;
  error: string | null;
  login: (data: { login: string; password: string }) => Promise<void | boolean>;
  logout: (router: Router) => void;
  getProduct: (id: string) => Promise<void | Produit>;
}

const useLoginStore = create<LoginStore>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      isLoadingProduct: false,
      profile: {
        id: null,
        login: null,
        username: null,
        firstname: null,
        lastname: null,
        role: null,
      },
      isLoading: false,
      error: null,
      login: async (data) => {
        set({ isLoading: true, error: null }); // Start loading, clear any previous error
        try {
          const response = await fetch(`${BASE_URL}/Login/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              login: data.login,
              password: data.password,
            }),
          });

          if (!response.ok) {
            set({
              error: "L'email ou le mot de passe est incorrect",
              isLoading: false,
            });
            return;
          }

          const responseData = await response.json();
          if (responseData.error) {
            set({
              error: "Erreur serveur, appelez un technicien",
              isLoading: false,
            });
            return;
          }

          set({
            isLoggedIn: true,
            profile: {
              id: responseData.userId,
              login: data.login,
              username: responseData.userName,
              firstname: responseData.surname,
              lastname: responseData.name,
              role: responseData.role,
            },
            isLoading: false,
            error: null,
          });
          return true;
        } catch (error) {
          set({
            error: "Échec de la connexion en raison d'une erreur réseau",
            isLoading: false,
          });
        } 
      },
      getProduct: async (id) => {
        set({
          isLoadingProduct: true,
        });
        try {
          const response = await fetch(`${BASE_URL}/Equipement/${id}`, {
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (!response.ok) {
            set({
              error: "Aucun équipement trouvé",
              isLoadingProduct: false,
            });
            return;
          }

          const responseData = await response.json();
          if (responseData.error) {
            set({
              error: "Erreur serveur, appelez un technicien",
              isLoadingProduct: false,
            });
            return;
          }

          set({
            isLoadingProduct: false,
          });
          return responseData;
        } catch (error) {
          set({
            error: "Échec de la connexion en raison d'une erreur réseau",
            isLoadingProduct: false,
          });
        }
      },

      logout: (router) => {
        set({
          isLoggedIn: false,
          profile: {
            id: null,
            login: null,
            username: null,
            firstname: null,
            lastname: null,
            role: null,
          },
          error: null,
        });
        router.replace("/");
      },
    }),
    {
      name: "login-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useLoginStore;
