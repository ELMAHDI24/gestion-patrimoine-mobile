import { ThemedText } from '@/components/ThemedText';
import { Link } from 'expo-router';
import useLoginStore from '../state';
import useInventaire from '@/hooks/useInvetaire';
import { useCallback, useEffect, useState } from 'react';
import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import useManageInventaire from '@/hooks/useManageInventaire';

export default function TabTwoScreen() {
  const { profile } = useLoginStore()
  const { getInventaire, inventaire } = useInventaire()
  const { emptyListeEquipments, emptyAllScanned, GetListeEquipments, liste_equipments, AllScannedProducts } = useManageInventaire()
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getInventaire(profile.id as number)
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  useEffect(() => {
    emptyAllScanned()
    emptyListeEquipments()
    getInventaire(profile.id as number)
    console.log('list Equipment', liste_equipments?.length)
    console.log('list all scanned', AllScannedProducts.length)
  }, [])


  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 100,
          }}
          refreshControl={
            <RefreshControl refreshing={refreshing}
              onRefresh={onRefresh} />
          }>
          <View style={{
            width: '100%',
            height: 150,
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
                  color: '#59B297',
                  maxWidth: 260,
                  textAlign: 'center',
                  lineHeight: 32
                }
              }
            >
              Liste des Emplacements Affectés
            </ThemedText>
          </View>
          <View
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              paddingInline: 20
            }}
          >
            {
              inventaire ?
                inventaire.map((item, index) => (
                  <View
                    key={index + item.emplacement}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      padding: 15,
                      gap: 10,
                      borderRadius: 5,
                      backgroundColor: '#eee',
                    }}
                  >

                    <View style={{
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}

                    >
                      <Text style={{
                        width: '50%',
                        fontWeight: 'bold',
                      }}> salle {item.emplacement} </Text>


                      <Link
                        href={'/scanner?emplacement=' + item.iD_Emplacement + '&inventaire=' + item.inventaire as '/scanner'}
                        style={{
                          backgroundColor: '#84f7ce',
                          padding: 10,
                          borderRadius: 10,
                        }}
                      >
                        <Text style={{
                        }}>Commencer</Text>
                      </Link>

                    </View>
                    <Text style={{
                      color: '#000',

                    }}>{item.nomInventaire} </Text>
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 10
                      }}
                    >
                      <Text style={{

                      }}>{item.dateDebut.slice(0, 10)} </Text>
                      <TabBarIcon name={'arrow-forward'}
                        size={16}
                      />
                      <Text style={{

                      }}>{item.dateFin.slice(0, 10)} </Text>
                    </View>
                  </View>
                )) :
                <View style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 10
                }}>
                  <View style={{
                    borderWidth: 1,
                    borderRadius: '20%',
                    borderColor: '#84f7ce',
                    backgroundColor: '#84f7ce',
                  }}>

                    <TabBarIcon name={'information'}
                      color={'white'}
                    />
                  </View>
                  <Text>Vous n'avez aucun inventaire à faire.</Text>
                </View>
            }
          </View>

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


