import { ThemedText } from '@/components/ThemedText';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import useManageInventaire from '@/hooks/useManageInventaire';
import { DataTable } from 'react-native-paper';
import useLoginStore from './state';
import { BASE_URL } from '@/constants/Connection';

export default function Scanner() {
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setloading] = useState(false)
  const [message, setMessage] = useState(null)

  const { AllScannedProducts } = useManageInventaire()
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const router = useRouter()
  const { emplacement, inventaire } = useLocalSearchParams()
  const { liste_equipments } = useManageInventaire()
  const { profile } = useLoginStore()

  const Equipement_OK = liste_equipments?.filter((item) => item.scanned).length || 0
  const Equipement_NOK = AllScannedProducts.length - (Equipement_OK || 0)
  const Equipement_NOS = liste_equipments?.filter((item) => !item.scanned).length || 0



  async function completer() {

    console.log('Completer')
    console.log('Equipement_OK', Equipement_OK)
    console.log('Equipement_NOK', Equipement_NOK)
    console.log('Equipement_NOS', Equipement_NOS)
    setloading(true)
    try {
      ///api/Rapport/CompleterInventaire?ID_Inventaire=DF1861F5-362B-4D3E-99D9-395C47692493&Equipement_OK=2&Equipement_NOK=3&Contenu=0&ID_Emplacement=77&ID_Personnel=1&Equipement_NOS=15
      const url = BASE_URL + `/Rapport/CompleterInventaire?ID_Inventaire=${inventaire}&Equipement_OK=${Equipement_OK}&Equipement_NOK=${Equipement_NOK}&Contenu=0&ID_Emplacement=${emplacement}&ID_Personnel=${profile.id}&Equipement_NOS=${Equipement_NOS}`

      console.log('url', url)
      const data = await fetch(url, {
        method: 'POST',
      })
      console.log('data', data)

      if (!data.ok) {
        setloading(false)
        console.log('error request')
        return
      }



      const response = await data.json()
      setloading(false)
      setMessage(response.message)

    } catch (error) {
      setloading(false)
      console.log('error', error)
    }
  }



  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 100,
            padding: 20
          }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          <Pressable
            onPress={() => {
              router.back()
            }
            }
          >
            <View
              style={{
                backgroundColor: '#3adaa2',
                borderRadius: 10,
                padding: 8,
                width: 100,
                display: 'flex',
                flexDirection: 'row',
                alignContent: 'center',
                justifyContent: 'center',
                gap: 10,
                marginBottom: 5
              }}
            >

              <Text
                style={{
                  color: '#fff',
                  fontWeight: '600'
                }}
              >Retour</Text>
            </View>
          </Pressable>
          <View style={{
            width: '100%',
            height: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>

            <ThemedText
              style={
                {
                  fontSize: 25,
                  fontWeight: 'condensed',
                  letterSpacing: -1,
                  marginTop: 25,
                  color: '#000',

                }
              }
            >
              Liste des produits scannées
            </ThemedText>
          </View>

          <View style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}>

            <Text style={{
              marginBottom: 15,
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              Produit Scannées :  {AllScannedProducts.length}

            </Text>
          </View>

          {
            !message ?
              <DataTable style={styles.container}>
                <DataTable.Header style={styles.tableHeader}>
                  <DataTable.Title
                  >

                    <Text style={{
                      fontWeight: 'bold',
                      color: 'white',
                      flex: 1,
                      fontSize: 13
                    }}>Numéro de série</Text>
                  </DataTable.Title>
                  <DataTable.Title
                    style={{
                      borderLeftWidth: 1,
                      borderColor: 'white',
                      paddingLeft: 10,
                      flex: 2,
                    }}
                  >
                    <Text style={{
                      fontWeight: 'bold',
                      color: 'white',
                      fontSize: 13,

                    }}>Designation</Text>
                  </DataTable.Title>

                </DataTable.Header>


                {
                  AllScannedProducts.map((item, index) =>
                    <DataTable.Row key={index} style={{
                      borderWidth: 1,
                      borderColor: '#59B297',
                      borderRadius: 14
                    }}>
                      <DataTable.Cell
                        style={{
                          borderRightWidth: 1,
                          borderColor: '#59B297',
                          flex: 1
                        }}
                      >{item.product_serie}</DataTable.Cell>
                      <DataTable.Cell
                        style={{
                          flex: 2,
                          paddingLeft: 10
                        }}
                      >{item.designation}</DataTable.Cell>
                    </DataTable.Row>)
                }

              </DataTable>
              :
              <View
                style={{
                  padding: 40,
                  backgroundColor: '#7be3bf34',
                  marginBottom: 20,
                  borderRadius: 25
                }}
              >

                <Text
                  style={{
                    color: 'green',
                    fontSize: 19
                  }}
                >
                  {message}
                </Text>
              </View>
          }
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              marginTop: 20
            }}
          >

            {
              message ?
                <Link
                  href={'/home/inventaire'}
                  style={{
                    paddingBlock: 10,
                    paddingInline: 30,
                    borderRadius: 100,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#59B297',

                  }}
                >
                  <Text
                    style={{
                      color: 'white',
                      width: 200,
                      textAlign: 'center',
                      paddingBlock: 12,
                      marginTop: 20,
                      borderRadius: 100,
                      fontSize: 18,
                    }}
                  >
                    Terminer
                  </Text>
                </Link>
                :
                AllScannedProducts.length > 0 &&
                <Pressable
                  onPress={completer}
                >
                  <Text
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
                    {
                      loading ? 'en cours..' : 'compléter'
                    }
                  </Text>
                </Pressable>
            }
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider >
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  tableHeader: {
    backgroundColor: '#59B297',
    borderRadius: 14,
    marginBottom: 10
  },
});

