import EpicRadialGradientBg from './EpicRadialGradientBg';
import { View, Text, Image, TouchableOpacity, Dimensions, StyleSheet, SafeAreaView, TouchableWithoutFeedback, Keyboard, PanResponder, Animated, Share } from 'react-native';
import epicUrbanRecomendedPlaces from '../epicUrbanDataMerc/epicUrbanRecomendedPlaces';
import { BlurView } from '@react-native-community/blur'; // додано
import { ScrollView } from 'react-native-gesture-handler';
import MapView, { Marker } from 'react-native-maps'; // ← правильно
import React, { useState, useRef, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface EpicUrbanPlaceProps {
    isFullEpicPlace: boolean;
    setIsFullEpicPlace: (value: boolean) => void;
    epicOpenedPage: string;
    isEpicMapOpened: boolean;
    setIsEpicMapOpened: (value: boolean) => void;
    showFact: boolean;
    setShowFact: (value: boolean) => void;
    epicPlaceFromHome?: object
}

const basicWidth = 0.921034242;

const EpicUrbanPlace: React.FC<EpicUrbanPlaceProps> = ({
    isFullEpicPlace,
    setIsFullEpicPlace,
    epicOpenedPage,
    isEpicMapOpened,
    setIsEpicMapOpened,
    showFact,
    setShowFact,
    epicPlaceFromHome
}) => {
    const dimensions = Dimensions.get('window');

    const styles = EpicUrbanPropStyles(dimensions);

    const [selectedEpicPlace, setSelectedEpicPlace] = useState(epicUrbanRecomendedPlaces[0]);
    const [factContentHeight, setFactContentHeight] = useState(dimensions.height * 0.22); // додано стан для висоти
    const [savedPlaces, setSavedPlaces] = useState<string[]>([]); // id збережених місць

    useEffect(() => {
        AsyncStorage.getItem('epicSavedUrbanPlaces').then(data => {
            if (data) setSavedPlaces(JSON.parse(data));
        });
    }, []);

    const toggleSavePlace = async (placeId: string) => {
        let updated: string[];
        if (savedPlaces.includes(placeId)) {
            updated = savedPlaces.filter(id => id !== placeId);
        } else {
            updated = [...savedPlaces, placeId];
        }
        setSavedPlaces(updated);
        await AsyncStorage.setItem('epicSavedUrbanPlaces', JSON.stringify(updated));
    };

    const filterEpicPlaces = () => {
        if (epicPlaceFromHome && epicPlaceFromHome.epicName) {
            return [epicPlaceFromHome];
        } else {
            switch (epicOpenedPage) {
                case 'Epic Saved':
                    return epicUrbanRecomendedPlaces.filter(place => savedPlaces.includes(place.id));
                case 'Recomended Place':
                    return epicUrbanRecomendedPlaces.filter(place => !place.isGallery);
                case 'Epic Gallery':
                    return epicUrbanRecomendedPlaces.filter(place => place.isGallery);
                default:
                    return epicUrbanRecomendedPlaces;
            }
        }
    };

    const epicPlacesToShow = filterEpicPlaces();

    return (
        <View>
            {/* Додаємо BlurView поверх картки, якщо showFact */}
            {isFullEpicPlace && showFact && (
                <>
                    <View style={{
                        justifyContent: 'center',
                        top: dimensions.height * 0.16,
                        left: dimensions.width * 0.055,
                        alignItems: 'center',
                        width: dimensions.width * 0.92,
                        zIndex: 2000,
                        position: 'absolute',
                    }}>
                        <Image
                            source={require('../assets/images/epicMessageFactBg.png')}
                            style={{
                                position: 'absolute',
                                resizeMode: 'stretch',
                                height: factContentHeight + dimensions.height * 0.05,
                                width: '95%',
                            }}
                        />
                        <View
                            style={{
                                justifyContent: 'flex-start',
                                flex: 1,
                                paddingVertical: dimensions.height * 0.04,
                                height: '100%',
                                paddingHorizontal: dimensions.width * 0.07,
                                paddingTop: dimensions.height * 0.04,
                                paddingBottom: dimensions.height * 0.03,
                                width: '100%',
                            }}
                            onLayout={e => setFactContentHeight(e.nativeEvent.layout.height)}
                        >
                            <Text style={{
                                marginTop: dimensions.height * 0.02,
                                marginBottom: dimensions.height * 0.01,
                                fontWeight: 'bold',
                                fontSize: dimensions.width * 0.045,
                                color: '#fff',
                            }}>
                                Interesting fact:
                            </Text>
                            <Text style={{
                                color: '#fff',
                                fontSize: dimensions.width * 0.032,
                            }}>
                                {selectedEpicPlace.epicInterestingFact}
                            </Text>

                            <TouchableOpacity style={[styles.epicYellowButtons, {
                                marginTop: dimensions.height * 0.01,
                                marginBottom: -dimensions.height * 0.02,
                            }]} onPress={() => {
                                Share.share({
                                    message: `Check out this epic place: ${selectedEpicPlace.epicInterestingFact}`
                                })
                            }}>
                                <Image
                                    source={require('../assets/icons/simpleShareIcon.png')}
                                    style={{
                                        width: dimensions.width * 0.061,
                                        height: dimensions.width * 0.061,
                                    }}
                                    resizeMode='contain'
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </>
            )}
            {!isFullEpicPlace ? (
                <ScrollView style={{}} contentContainerStyle={{
                    paddingBottom: dimensions.height * 0.4024244325,
                }}>
                    {epicPlacesToShow.length === 0 && (
                        <Text style={{
                            textAlign: 'center',
                            fontSize: dimensions.width * 0.05,
                            fontWeight: 'bold',
                            marginTop: dimensions.height * 0.304234,
                            color: '#fff',
                        }}>
                            No saved places
                        </Text>
                    )}
                    {epicPlacesToShow.map((epicPlace, index) => (
                        <View key={epicPlace.id} style={{
                            marginTop: index === 0 ? dimensions.height * 0.03 : dimensions.height * 0.02,
                            paddingHorizontal: dimensions.width * 0.04,
                            borderRadius: dimensions.width * 0.05,
                            backgroundColor: '#003C8D',
                            alignItems: 'center',
                            paddingVertical: dimensions.height * 0.017,
                            alignSelf: 'center',
                            width: dimensions.width * basicWidth,
                        }}>
                            <Image
                                source={epicPlace.epicImage}
                                style={{
                                    width: '100%',
                                    height: dimensions.height * 0.127,
                                    borderRadius: dimensions.height * 0.021,
                                }}
                                resizeMode='cover'
                            />

                            <View style={{
                                width: '100%',
                                alignItems: 'center',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginTop: dimensions.height * 0.016,
                            }}>
                                <View style={{
                                    width: '70%',
                                }}>
                                    <Text style={{
                                        textAlign: 'left',
                                        fontWeight: '600',
                                        fontSize: dimensions.width * 0.05,
                                        color: '#fff',
                                    }}>
                                        {epicPlace.epicName}
                                    </Text>

                                    <Text style={{
                                        color: '#fff',
                                        marginTop: dimensions.height * 0.008,
                                        textAlign: 'left',
                                        maxWidth: dimensions.width * 0.57,
                                        fontSize: dimensions.width * 0.03,
                                    }} numberOfLines={3} ellipsizeMode='tail'>
                                        {epicPlace.epicDescription}
                                    </Text>
                                </View>

                                <View style={{
                                    gap: dimensions.width * 0.0210123,
                                    alignItems: 'center',
                                    width: dimensions.width * 0.25,
                                    justifyContent: 'center',
                                    flexDirection: 'row',
                                }}>
                                    <TouchableOpacity
                                        style={[styles.epicYellowButtons, {
                                            backgroundColor: savedPlaces.includes(epicPlace.id) ? 'transparent' : '#FFEB00',
                                        }]}
                                        onPress={() => toggleSavePlace(epicPlace.id)}
                                    >
                                        {savedPlaces.includes(epicPlace.id) && (
                                            <EpicRadialGradientBg size={dimensions.width * 0.12} zIndex={0} />
                                        )}
                                        <Image
                                            source={
                                                savedPlaces.includes(epicPlace.id)
                                                    ? require('../assets/icons/epicYellowSavedFullIcon.png')
                                                    : require('../assets/icons/emptyCircleSavedIcon.png')
                                            }
                                            style={{
                                                width: dimensions.width * 0.061,
                                                height: dimensions.width * 0.061,
                                                zIndex: 1
                                            }}
                                            resizeMode='contain'
                                        />
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => {
                                        setSelectedEpicPlace(epicPlace);
                                        setIsFullEpicPlace(true);
                                    }} style={styles.epicYellowButtons}>
                                        <Image
                                            source={require('../assets/icons/squareShareIcon.png')}
                                            style={{
                                                width: dimensions.width * 0.055,
                                                height: dimensions.width * 0.55,
                                            }}
                                            resizeMode='contain'
                                        />
                                    </TouchableOpacity>

                                </View>
                            </View>
                        </View>
                    ))}

                </ScrollView>
            ) : (
                <ScrollView style={{}} contentContainerStyle={{
                    paddingBottom: dimensions.height * 0.19,
                }} scrollEnabled={!showFact}>
                    <View style={{
                        overflow: 'hidden',
                        alignSelf: 'center',
                        backgroundColor: '#003C8D',
                        alignItems: 'center',
                        marginTop: dimensions.height * 0.02,
                        borderRadius: dimensions.width * 0.05,
                        
                        width: dimensions.width * basicWidth,
                    }}>
                        {showFact && (
                            <BlurView
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    zIndex: 1000,
                                }}
                                blurType="light"
                                blurAmount={3}
                                reducedTransparencyFallbackColor="rgba(0,0,0,0.3)"
                            />
                        )}
                        <View style={{
                            paddingVertical: dimensions.height * 0.017,
                            height: '100%',
                            paddingHorizontal: dimensions.width * 0.04,
                            alignSelf: 'center',
                            width: '100%',
                        }}>
                            <View style={{
                                borderRadius: dimensions.height * 0.021,
                                width: '100%',
                                height: dimensions.height * 0.25,
                            }}>
                                <TouchableOpacity style={[styles.epicYellowButtons, {
                                    zIndex: 1000,
                                    right: dimensions.width * 0.04,
                                    top: -dimensions.height * 0.01,
                                    position: 'absolute',
                                }]} onPress={() => setShowFact((epicPr) => !epicPr)}>
                                    <Image
                                        source={require('../assets/icons/interestingFactIcon.png')}
                                        style={{
                                            width: dimensions.width * 0.061,
                                            height: dimensions.width * 0.061,
                                        }}
                                        resizeMode='contain'
                                    />
                                </TouchableOpacity>

                                <Image
                                    source={selectedEpicPlace.epicImage}
                                    style={{
                                        width: '100%',
                                        height: dimensions.height * 0.25,
                                        borderRadius: dimensions.height * 0.021,
                                    }}
                                    resizeMode='cover'
                                />
                            </View>
                            <View style={{
                                width: '100%',
                                alignItems: 'center',
                                marginVertical: dimensions.height * 0.02,
                            }}>
                                <Text style={{
                                    alignSelf: 'flex-start',
                                    fontSize: dimensions.width * 0.05,
                                    textAlign: 'left',
                                    fontWeight: '600',
                                    color: '#fff',
                                }}>
                                    {selectedEpicPlace.epicName}
                                </Text>

                                <View style={{
                                    marginVertical: dimensions.height * 0.023,
                                    alignItems: 'center',
                                    alignSelf: 'flex-start',
                                    justifyContent: 'flex-start',
                                    flexDirection: 'row',
                                }}>
                                    <Image
                                        source={require('../assets/icons/epicYellowPinIcon.png')}
                                        style={{
                                            width: dimensions.height * 0.04,
                                            height: dimensions.height * 0.04,
                                            marginRight: dimensions.width * 0.016,
                                        }}
                                        resizeMode='contain'
                                    />

                                    <Text style={{
                                        textAlign: 'left',
                                        fontWeight: '700',
                                        fontSize: dimensions.width * 0.035,
                                        color: '#FFEB00',
                                    }}>
                                        {`${Math.abs(selectedEpicPlace.epicCoordinates.latitude).toFixed(4)}° ${selectedEpicPlace.epicCoordinates.latitude >= 0 ? 'N' : 'S'}, ${Math.abs(selectedEpicPlace.epicCoordinates.longitude).toFixed(4)}° ${selectedEpicPlace.epicCoordinates.longitude >= 0 ? 'E' : 'W'}`}
                                    </Text>
                                </View>

                                {!isEpicMapOpened ? (
                                    <>
                                        <Text style={{
                                            marginTop: dimensions.height * 0.008,
                                            textAlign: 'left',
                                            fontSize: dimensions.width * 0.03,
                                            color: '#fff',
                                        }}>
                                            {selectedEpicPlace.epicDescription}
                                        </Text>

                                        <View style={{
                                            gap: dimensions.width * 0.0210123,
                                            justifyContent: 'center',
                                            alignSelf: 'flex-start',
                                            alignItems: 'center',
                                            flexDirection: 'row',
                                        }}>
                                            <TouchableOpacity
                                                style={[styles.epicYellowButtons, {
                                                    backgroundColor: savedPlaces.includes(selectedEpicPlace.id) ? 'transparent' : '#FFEB00',
                                                }]}
                                                onPress={() => toggleSavePlace(selectedEpicPlace.id)}
                                            >
                                                {savedPlaces.includes(selectedEpicPlace.id) && (
                                                    <EpicRadialGradientBg size={dimensions.width * 0.12} zIndex={0} />
                                                )}
                                                <Image
                                                    source={
                                                        savedPlaces.includes(selectedEpicPlace.id)
                                                            ? require('../assets/icons/epicYellowSavedFullIcon.png')
                                                            : require('../assets/icons/emptyCircleSavedIcon.png')
                                                    }
                                                    style={{
                                                        width: dimensions.width * 0.061,
                                                        height: dimensions.width * 0.061,
                                                        zIndex: 1
                                                    }}
                                                    resizeMode='contain'
                                                />
                                            </TouchableOpacity>

                                            <TouchableOpacity onPress={() => {
                                                Share.share({
                                                    message: `I found this epic place: ${selectedEpicPlace.epicName} - ${selectedEpicPlace.epicDescription}!`
                                                })
                                            }} style={styles.epicYellowButtons}>
                                                <Image
                                                    source={require('../assets/icons/simpleShareIcon.png')}
                                                    style={{
                                                        width: dimensions.width * 0.055,
                                                        height: dimensions.width * 0.55,
                                                    }}
                                                    resizeMode='contain'
                                                />
                                            </TouchableOpacity>
                                            <TouchableOpacity onPress={() => {
                                                setIsEpicMapOpened(true);
                                            }} style={styles.epicYellowButtons}>
                                                <Image
                                                    source={require('../assets/icons/mapPinIcon.png')}
                                                    style={{
                                                        width: dimensions.width * 0.055,
                                                        height: dimensions.width * 0.55,
                                                    }}
                                                    resizeMode='contain'
                                                />
                                            </TouchableOpacity>
                                        </View>
                                    </>
                                ) : (
                                    <View style={{
                                        height: dimensions.height * 0.19,
                                        overflow: 'hidden',
                                        borderRadius: dimensions.width * 0.05,
                                        width: '100%',
                                    }}>
                                        <TouchableOpacity style={[styles.epicYellowButtons, {
                                            zIndex: 1000,
                                            left: dimensions.width * 0.04,
                                            top: -dimensions.height * 0.016,
                                            position: 'absolute',
                                        }]} onPress={() => { setIsEpicMapOpened(false); }}>
                                            <Image
                                                source={require('../assets/icons/arrowLeftIcon.png')}
                                                style={{
                                                    width: dimensions.width * 0.061,
                                                    height: dimensions.width * 0.061,
                                                }}
                                                resizeMode='contain'
                                            />
                                        </TouchableOpacity>
                                        <MapView
                                            style={{
                                                width: '100%',
                                                height: dimensions.height * 0.19,
                                            }}
                                            initialRegion={{
                                                longitudeDelta: 0.01,
                                                latitudeDelta: 0.01,
                                                longitude: selectedEpicPlace.epicCoordinates.longitude,
                                                latitude: selectedEpicPlace.epicCoordinates.latitude,
                                            }}
                                            region={{
                                                longitudeDelta: 0.01,
                                                longitude: selectedEpicPlace.epicCoordinates.longitude,
                                                latitude: selectedEpicPlace.epicCoordinates.latitude,
                                                latitudeDelta: 0.01,
                                            }}
                                        >
                                            <Marker
                                                coordinate={selectedEpicPlace.epicCoordinates}
                                                title={selectedEpicPlace.epicName}
                                                description={selectedEpicPlace.epicDescription}
                                                pinColor="#FFEB00"
                                            />
                                        </MapView>
                                    </View>
                                )}
                            </View>
                        </View>
                    </View>
                </ScrollView>
            )}
        </View>
    );
};

const EpicUrbanPropStyles = (dimensions: { width: number; height: number }) => StyleSheet.create({
    epicYellowButtons: {
        width: dimensions.width * 0.12,
        borderRadius: dimensions.width * 0.5,
        height: dimensions.width * 0.12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFEB00',

        marginVertical: dimensions.height * 0.025,
        elevation: 5,
        shadowOffset: { width: -dimensions.width * 0.01, height: dimensions.height * 0.01 },
        shadowOpacity: 0.7,
        shadowRadius: 3.84,
        shadowColor: '#000',
    }
});

export default EpicUrbanPlace;

