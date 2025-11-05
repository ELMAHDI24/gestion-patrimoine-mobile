import { ThemedText } from '@/components/ThemedText';
import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import CameraInventaire from '@/components/camera-inventaire';
import { useEffect } from 'react';
import useManageInventaire from '@/hooks/useManageInventaire';


export default function Scanner() {
  const { emplacement, inventaire } = useLocalSearchParams()

  const { liste_equipments, GetListeEquipments } = useManageInventaire()


  useEffect(() => {
    const fetchData = async () => {
      if (!liste_equipments) {
        console.log('Getting the Liste Equipments------------------------------------------')
        await GetListeEquipments(emplacement as string)
      }
      console.log('Liste Equipments', liste_equipments)
      return
    }

    fetchData()
  }
    , [])

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollView}
        >
          <View style={{
            width: '100%',
            height: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>

            <ThemedText
              style={
                {
                  fontSize: 25,
                  fontWeight: 'condensed',
                  letterSpacing: -1,
                  marginVertical: 20,
                  color: '#59B297'
                }
              }
            >
              Inventaires
            </ThemedText>
          </View>
          <View
            style={{
              width: '90%',
              height: '70%',
              borderRadius: 25,
              overflow: 'hidden'
            }}
          >
            <CameraInventaire
              inventaire={inventaire as string}
              emplacement={emplacement as string}
            />

          </View>

          <Link
            href={'/produits-scannees?emplacement=' + emplacement + '&inventaire=' + inventaire as '/scanner'}
            style={{
              backgroundColor: '#59B297',
              color: 'white',
              width: 200,
              textAlign: 'center',
              paddingBlock: 12,
              marginTop: 20,
              borderRadius: 100,
              fontSize: 18
            }}
          >
            compléter
          </Link>
          <Link
            href={'/home/inventaire'}
            style={{
              color: '#59B297',
              paddingBlock: 12,
              marginTop: 10,
              borderRadius: 100,
              fontSize: 18,
              width: 200,
              textAlign: 'center',
              backgroundColor: '#eee'
            }}
          >
            Retour
          </Link>

        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',


  },
});


