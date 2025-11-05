import { BASE_URL } from "@/constants/Connection";
import { create } from "zustand";

interface InventaireType {
  id: number;
  dateDebut: string;
  inventaire: string;
  dateFin: string;
  idResponsable: string;
  responsable: string;
  iD_Emplacement: number;
  emplacement: string;
  nomInventaire: string;
}

interface InventaireStore {
  isLoading: boolean;
  error: string | null;
  inventaire: InventaireType[] | null;
  getInventaire: (userId: number) => Promise<void>;
  id_emplacement: number | null;
  setIdEmplacement: (id: number) => void;
}

const useInventaire = create<InventaireStore>()((set) => ({
  isLoading: false,
  error: null,
  inventaire: null,
  id_emplacement: null,
  setIdEmplacement: (id) => {
    set({
      id_emplacement: id,
    });
  },
  getInventaire: async (userId) => {
    set({
      isLoading: true,
      inventaire: null,
      error: null,
    });
    try {
      const response = await fetch(`${BASE_URL}/Liste_Inventaire/${userId}`);

      if (!response.ok) {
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
        isLoading: false,
        error: null,
        inventaire: responseData,
      });
      return;
    } catch (error) {
      set({
        error: "Échec de la connexion en raison d'une erreur réseau",
        isLoading: false,
      });
    }
  },
}));

export default useInventaire;
