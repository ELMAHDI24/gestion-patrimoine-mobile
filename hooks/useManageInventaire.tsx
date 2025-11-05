import { BASE_URL } from "@/constants/Connection";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface TrackedEquipment {
  iD_Equipement: string | null;
  numero_Produit: string | null;
  numero_Serie: string | null;
  designation: string | null;
  emplacement: string | null;
  scanned: boolean | null
}

interface ManageInventaireStore {
  error: string | null;
  liste_equipments: TrackedEquipment[] | null;
  AllScannedProducts: { designation: string, product_serie: string }[];
  GetListeEquipments: (inventaire: string) => Promise<void>;
  emptyListeEquipments: () => void;
  setEquipmentScanned: (id: string) => void;
  getProductName: (id: string) => Promise<string | null>;
  getProductSerie: (id: string) => Promise<string | null>;
  AddScannedProduct: (product_serie: string, designation: string) => void;
  CheckScanned: (product_serie: string) => boolean;
  emptyAllScanned: () => void;
  VerifierEquipment: (id: string, id_empl: string, inventaire: string, user: number) => Promise<void>;
}


const useManageInventaire = create<ManageInventaireStore>()(
  persist(
    (set, get) => ({
      error: null,
      liste_equipments: null,
      AllScannedProducts: [],
      GetListeEquipments: async (emplacement) => {
        try {
          const url = `${BASE_URL}/EquipementInventaire/${emplacement}`
          const response = await fetch(url);
          console.log('url', url)
          if (!response.ok) {
            console.log('error in /EquipementInventaire/ route, contacter le Responsable IT')
            set({
              error: 'error in /EquipementInventaire/ route, contacter le Responsable IT'
            })
            return;
          }

          const responseData = await response.json();
          console.log('GetListeEquipments list', responseData.length)
          if (responseData.error) {
            set({
              error: "Erreur serveur, appelez un technicien",
            });
            return;
          }

          const list: TrackedEquipment[] = responseData.map((item: TrackedEquipment) => ({
            ...item,
            scanned: false,
          }));
          set({
            liste_equipments: list
          });

          return;
        } catch (error) {
          set({
            error: "Échec de la connexion en raison d'une erreur réseau",
          });
        }
      },
      setEquipmentScanned: (id) => {
        const { liste_equipments } = get()
        if (!liste_equipments) return

        set({
          liste_equipments: [...liste_equipments.map((item) => {
            if (item.numero_Serie === id) return {
              ...item,
              scanned: true
            }
            return item
          })]
        })
        return
      },
      emptyListeEquipments: () => {
        set({
          liste_equipments: null
        })
      },
      getProductName: async (id) => {

        try {
          const response = await fetch(`${BASE_URL}/Equipement/${id}`, {
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (!response.ok) {
            return null
          }

          const responseData = await response.json()
          if (responseData.error) {
            return null
          }


          return responseData.designation;
        } catch (error) {
          return null
        }
      },
      getProductSerie: async (id) => {

        try {
          const url = `${BASE_URL}/Equipement/${id}`
          const response = await fetch(url, {
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (!response.ok) {
            return null
          }

          const responseData = await response.json()
          if (responseData.error) {
            return null
          }


          return responseData.numero_Serie;
        } catch (error) {
        }
      },
      AddScannedProduct: (product_serie, designation) => {
        const { AllScannedProducts } = get()
        const exist = AllScannedProducts.find((item) => item.product_serie === product_serie)
        if (exist) return
        set({
          AllScannedProducts: [...AllScannedProducts, { designation, product_serie }]
        })
      },
      VerifierEquipment: async (id, id_empl, inventaire, user) => {
        try {
          //api/VerificationEquipements/VerifyEquipement?numeroProduit=FUJI009004&idEmplacement=4&idInventaire=5F769AF6-5D54-4F6A-8D69-2460CAE1EC55
          const url = `${BASE_URL}/VerificationEquipements/VerifyEquipement?numeroProduit=${id}&idEmplacement=${id_empl}&idInventaire=${inventaire}&visaUser=${user}`
          const response = await fetch(url, {
            method: 'POST',
            headers: {
              "Content-Type": "application/json",
            },
          })
          return
        } catch (error) {
          return
        }
      },
      CheckScanned: (product_serie) => {
        const { AllScannedProducts } = get()
        const exist = AllScannedProducts.find((item) => item.product_serie === product_serie)
        if (exist) return true
        return false
      },
      emptyAllScanned: () => {
        set({
          AllScannedProducts: []
        })

      },
    }),

    {
      name: "manager-inventaire-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useManageInventaire;
