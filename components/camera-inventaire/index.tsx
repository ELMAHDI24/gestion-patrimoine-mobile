import React, { useEffect, useState } from 'react'
import { CameraView, Camera } from "expo-camera";
import useCameraStore from '@/app/camera_state';
import { Audio } from 'expo-av';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useManageInventaire from '@/hooks/useManageInventaire';
import useLoginStore from '@/app/state';

function CameraInventaire({
    inventaire,
    emplacement
}: {
    inventaire: string
    emplacement: string
}) {
    const [scanned, setScanned] = useState(false)
    const [id, setId] = useState<null | string>(null)
    const [productName, setproductName] = useState<null | string>(null)
    const [alreadyscanned, setAlreadyscanned] = useState(false)
    const [numeroSerie, setNumeroSerie] = useState<null | string>(null)
    const [working_numero_serie, setWorking_numero_serie] = useState<null | string>(null)

    const { active, hasPermission, setPermission } = useCameraStore()
    const { setEquipmentScanned, getProductName, AddScannedProduct, VerifierEquipment, CheckScanned, getProductSerie } = useManageInventaire()
    const { profile } = useLoginStore()

    useEffect(() => {
        const getCameraPermissions = async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            if (status === "granted") {
                setPermission(true)
            }
        };
        getCameraPermissions();
    }, []);

    async function playSound() {
        const { sound } = await Audio.Sound.createAsync(require('@/assets/scanner.mp3')
        );
        await sound.playAsync();
    }


    const handleBarcodeScanned = async ({ type, data }: {
        type: string
        data: string
    }) => {
        setAlreadyscanned(false)
        playSound()
        setScanned(true);

        if (data.includes(" - ")) {
            const [first, second] = data.split(" - ")
            const p1 = await getProductSerie(first.replaceAll(' ', '').replaceAll('/', ''))
            if (p1) {
                setNumeroSerie(p1)
                setWorking_numero_serie(p1)
            } else {
                const p2 = await getProductSerie(second.replaceAll(' ', '').replaceAll('/', ''))
                if (p2) {
                    setNumeroSerie(p2)
                    setWorking_numero_serie(p2)
                }
            }
        } else {
            setNumeroSerie(null)
            const p = await getProductSerie(data.replaceAll(' ', '').replaceAll('/', ''))
            setWorking_numero_serie(p)
        }


        if (CheckScanned(numeroSerie as string)) {
            setId(null)
            setScanned(false)
            setAlreadyscanned(true)
        } else {
            setId(data)
            const p_name = await getProductName(working_numero_serie as string)
            setproductName(p_name)
            setNumeroSerie(working_numero_serie)
        }
    }




    if (hasPermission === false) return <Text>Grant Permission to the camera</Text>
    if (hasPermission === undefined) return <Text>Grant Permission to the camera</Text>

    function annuler() {
        setId(null)
        setproductName(null)
        setScanned(false)
    }

    async function Valider() {
        if (working_numero_serie) {
            const user = profile.id
            if (!user) return
            await VerifierEquipment(working_numero_serie as string, emplacement, inventaire, user)
            setEquipmentScanned(working_numero_serie as string)
            setScanned(false)
            if (productName !== null && productName !== null) {
                AddScannedProduct(numeroSerie as string, productName as string)
            }
        }
    }
    return (
        <>

            {
                active &&
                <CameraView
                    onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                    barcodeScannerSettings={{
                        barcodeTypes: ["qr"],
                    }}
                    style={
                        StyleSheet.absoluteFillObject
                    }
                    active={active}
                />
            }

            {
                alreadyscanned && <AlreadyScanned
                    seTAlreadyscanned={setAlreadyscanned}
                />
            }

            {
                id && scanned &&

                <View style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}

                >

                    <View style={{
                        height: 350,
                        width: '90%',
                        backgroundColor: 'white',
                        borderRadius: 20,
                        paddingInline: 20,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>

                        <Text
                            style={{
                                fontSize: 28,
                            }}
                        >
                            {productName ? productName : 'null'}
                        </Text>
                        <Text
                            style={{
                                fontSize: 20,
                            }}
                        >
                            N° série : {numeroSerie ? numeroSerie : 'null'}
                        </Text>
                        <View
                            style={{
                                flexDirection: 'row'
                            }}
                        >

                            <Pressable
                                onPress={() => annuler()}
                                style={{
                                    top: '40%',
                                    width: 'auto',
                                    marginHorizontal: 'auto',
                                    padding: 10,
                                    borderRadius: 20,
                                }}>

                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    gap: 10,
                                    padding: 10,
                                    borderRadius: 5
                                }}>

                                    <Ionicons style={{
                                        fontSize: 20,
                                        color: 'red'
                                    }}
                                        name="close"
                                    />
                                    <Text style={{
                                        fontSize: 16,
                                        color: 'red'
                                    }}>Annuler</Text>
                                </View>
                            </Pressable>
                            <Pressable
                                onPress={() => {
                                    Valider()
                                }}
                                style={{
                                    top: '40%',
                                    width: 'auto',
                                    marginHorizontal: 'auto',
                                    padding: 10,
                                    borderRadius: 20,
                                }}>

                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    gap: 10,
                                    backgroundColor: '#59B297',
                                    padding: 10,
                                    borderRadius: 5,
                                    width: 130
                                }}>


                                    <Text style={{
                                        fontSize: 16

                                    }}>Valider</Text>
                                </View>
                            </Pressable>
                        </View>
                    </View>
                </View>

            }
        </>
    )
}

export default CameraInventaire





function AlreadyScanned({
    seTAlreadyscanned
}: {
    seTAlreadyscanned: React.Dispatch<React.SetStateAction<boolean>>
}) {
    return (
        <View style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>

            <View style={{
                height: 150,
                width: '90%',
                backgroundColor: 'white',
                borderRadius: 20,
                paddingInline: 20,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>

                <Text
                    style={{
                        fontSize: 20,
                    }}
                >
                    Ce produit a déjà été scanné
                </Text>

                <View
                    style={{
                        flexDirection: 'row'
                    }}
                >


                    <Pressable
                        onPress={() => {
                            seTAlreadyscanned(false)
                        }}
                        style={{
                            top: '40%',
                            width: 'auto',
                            marginHorizontal: 'auto',
                            padding: 10,
                            borderRadius: 20,
                        }}>

                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: 10,
                            padding: 10,
                            borderRadius: 5
                        }}>

                            <Ionicons style={{
                                fontSize: 20,
                                color: 'red'
                            }}
                                name="close"
                            />
                            <Text style={{
                                fontSize: 16,
                                color: 'red'
                            }}>Annuler</Text>
                        </View>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}