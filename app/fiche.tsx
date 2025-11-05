import { StyleSheet, Image, Platform, Text, FlatList, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import * as Clipboard from 'expo-clipboard';
import useLoginStore from './state';

interface Produit {
    iD_Equipement: null | string,
    designation: null | string,
    type: null | string,
    modele: null | string,
    numero_Serie: null | string,
    marque: null | string,
    accessoires: null | string,
    emplacement: null | string,
    date_Acquisition: null | string,
    date_Mise_En_Marche: null | string,
    statut: null | string,
    raison_Sociale_Fournisseur: null | string,
    garantie_Remaining: null | string,
    date_Maintenance_Prev: null | string,
    num_Contrat_Maintenance: null | string,
}
export default function TabTwoScreen() {
    const params = useLocalSearchParams()
    const [product, setProduit] = useState<null | Produit>(null)

    const { getProduct, error } = useLoginStore()
    const router = useRouter()


    useEffect(() => {
        const id = params.id as string
        if (!id) return

        async function fetchProduct() {
            if (id.includes(" - ")) {
                const [first, second] = id.split(" - ")
                const p1 = await getProduct(first.replaceAll('/', ''))

                if (p1) {
                    setProduit(JSON.parse(JSON.stringify(p1)))
                } else {
                    const p2 = await getProduct(second.replaceAll('/', ''))
                    if (p2) setProduit(JSON.parse(JSON.stringify(p2)))
                    else setProduit(null)
                }


            } else {
                const p = await getProduct((params.id as string).replaceAll('/', ''))
                if (p) setProduit(p)
                else setProduit(null)

            }
        }

        fetchProduct()

    }, [params.id])
    return (
        <View
            style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#fff',
                position: 'relative',
                flex: 1,
            }}
        >

            <ScrollView
                contentContainerStyle={{
                    paddingBottom: 100
                }}
                style={{
                    flex: 1,
                    backgroundColor: '#fff',
                    width: '100%',
                    height: '100%',
                    paddingTop: 40,
                    paddingHorizontal: 30,
                }}
            >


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
                {
                    product ?
                        <ThemedView style={styles.titleContainer}>
                            <ThemedText type="title" style={{
                                fontSize: 30
                            }}>{product.designation}</ThemedText>
                        </ThemedView>
                        : <ThemedView style={styles.titleContainer}>
                            <ThemedText type="title" style={{
                                fontSize: 30,
                                color: '#eee',
                                backgroundColor: '#eee',

                            }}>ThinkCentre M75q Tiny Gen 2</ThemedText>
                        </ThemedView>
                }
                {
                    params.id ? <Pressable style={{
                        marginHorizontal: 'auto'
                    }}
                        onPress={async () => {
                            await Clipboard.setStringAsync(params.id as string);
                        }}
                    >
                        <ThemedText
                            style={{
                                color: '#3adaa2',
                                letterSpacing: 5,
                                borderColor: '#3adaa2',
                                backgroundColor: '#3adaa218',
                                borderWidth: 0,
                                paddingHorizontal: 6,
                                borderRadius: 4,
                                alignContent: 'center',
                                textAlign: 'center',
                                marginBottom: 20,

                            }}
                        >{product?.numero_Serie}</ThemedText>
                    </Pressable> :
                        <Link style={{
                            marginHorizontal: 'auto'
                        }}
                            href={'/home'}
                        >
                            <View>

                                <ThemedText
                                    style={{
                                        color: '#3adaa2',
                                        borderColor: '#3adaa2',
                                        backgroundColor: '#3adaa218',
                                        borderWidth: 0,
                                        paddingHorizontal: 6,
                                        borderRadius: 4
                                    }}
                                >scanner un produit</ThemedText>
                            </View>
                        </Link>
                }
                {
                    product &&
                    <View style={{
                        marginHorizontal: 'auto',
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 30
                    }}
                    >
                        <Text style={{ fontWeight: '600' }}>Etat</Text>
                        <ThemedText
                            style={{
                                borderColor: product.statut === 'actif' ? '#16d316' : '#ea2b05',
                                borderWidth: 1,
                                color: product.statut === 'actif' ? '#16d316' : '#ea2b05',
                                minWidth: 100,
                                textAlign: 'center',
                                paddingHorizontal: 14,
                                paddingVertical: 0,
                                borderRadius: 999,
                                fontSize: 13
                            }}
                        > {
                                product.statut
                            }</ThemedText>
                    </View>
                }

                <View style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    paddingVertical: 20,

                }}
                >
                    <View
                        style={{
                        }}
                    >
                        <ThemedText
                            style={{
                                fontSize: 18,
                                color: '#3adaa2',
                                fontWeight: 'bold'
                            }}
                        >Acquisition</ThemedText>
                        {product ? <ThemedText
                            style={{
                                fontSize: 19,
                                fontWeight: 'bold'
                            }}
                        >
                            {new Date(product.date_Acquisition as string).toLocaleDateString()}
                        </ThemedText> :
                            <ThemedText
                                style={{
                                    fontSize: 15,
                                    fontWeight: 'bold',
                                    color: '#eee',
                                    backgroundColor: '#eee',
                                }}
                            >10/10/2024</ThemedText>
                        }
                    </View>
                    <View
                        style={{
                            display: 'flex',
                            alignItems: 'flex-end'
                        }}
                    >
                        <ThemedText
                            style={{
                                fontSize: 18,
                                color: '#3adaa2',
                                fontWeight: 'bold'
                            }}
                        >Mise En Marche</ThemedText>
                        {product ? <ThemedText
                            style={{
                                fontSize: 19,
                                fontWeight: 'bold'
                            }}
                        >

                            {new Date(product.date_Mise_En_Marche as string).toLocaleDateString()}
                        </ThemedText> :
                            <ThemedText
                                style={{
                                    fontSize: 15,
                                    fontWeight: 'bold',
                                    color: '#eee',
                                    backgroundColor: '#eee',
                                }}
                            >10/10/2024</ThemedText>
                        }
                    </View>
                </View>



                <View style={{
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 30,
                    paddingTop: 20
                }}>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'home'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>Emplacement</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>{product && (typeof product.emplacement === 'object' ? '' : product.emplacement)}</ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'hammer'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>Fournisseur</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>{product && product.raison_Sociale_Fournisseur}</ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'receipt'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>Garantie</ThemedText>
                        <View
                            style={styles.data_button}

                        >
                            <ThemedText>{product && product.garantie_Remaining}</ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'grid'} color={'#3adaa2'}
                            style={styles.data_icon}

                        />
                        <ThemedText
                            style={styles.data_title}

                        >Accessoires</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>
                                {product && product.accessoires}
                            </ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'shapes'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>Type</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>
                                {product && product.type}
                            </ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'ribbon'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>Marque</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>{
                                product && product.marque
                            }</ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'cog'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>Model</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>{product && product.modele}</ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'logo-apple-ar'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>N° contrat Maintenance</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>{product && (typeof product.num_Contrat_Maintenance === 'object' ? '' : product.num_Contrat_Maintenance)}</ThemedText>
                        </View>
                    </View>
                    <View style={{
                        width: '100%',
                        gap: 10
                    }}>
                        <TabBarIcon name={'calendar-number'} color={'#3adaa2'}
                            style={styles.data_icon}
                        />
                        <ThemedText style={styles.data_title}>Date de Maintenance Preventif</ThemedText>
                        <View
                            style={styles.data_button}
                        >
                            <ThemedText>{product && (typeof product.date_Maintenance_Prev === 'object' ? '' : new Date(product.date_Maintenance_Prev as string).toLocaleDateString())}</ThemedText>
                        </View>
                    </View>

                </View>


            </ScrollView >
        </View >

    );
}

const styles = StyleSheet.create({
    data_button: {
        padding: 13,
        backgroundColor: '#eeeeee68',
        borderColor: '#3adaa2',
        borderWidth: 1,
        borderRadius: 5
    },
    data_title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#3adaa2',
        paddingLeft: 25
    },
    data_icon: {
        position: 'absolute',
        fontSize: 18,
        left: 0,
        top: 5
    },
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute',
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8,
        marginBlock: 20
    },
});
