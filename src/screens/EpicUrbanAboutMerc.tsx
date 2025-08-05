import EpicPageTitle from '../components/EpicPageTitle';
import {
    TouchableOpacity,
    Dimensions,
    Share,
    View,
    Image,
    Text,
} from 'react-native';

import React from 'react';

const basicWidth = 0.921034242;

const EpicUrbanAboutMerc = () => {
    const dimensions = Dimensions.get('window');

    return (
        <View style={{ flex: 1, }}>
            <View>
                <EpicPageTitle
                    dimensions={dimensions}
                    basicWidth={basicWidth}
                    epicOpenedPage={'Epic Info'}
                />
            </View>

            <View style={{
                alignItems: 'center',
                paddingHorizontal: dimensions.width * 0.0555,
                width: dimensions.width * basicWidth,
                backgroundColor: '#003C8D',
                alignSelf: 'center',
                borderRadius: dimensions.width * 0.05,
                marginTop: dimensions.height * 0.03,
                overflow: 'hidden',
            }}>
                <Text style={{
                    color: '#fff',
                    fontSize: dimensions.width * 0.035,
                    textAlign: 'left',
                    marginTop: dimensions.height * 0.019,
                }}>
                    Epic Urban Merc Ur Highlights is your personal guide to the most vibrant corners of Germany. A convenient interactive map, detailed descriptions and photos of popular locations, interesting facts, as well as the ability to save your favorite places and share them with friends. Discover new horizons with Kira!
                </Text>

                <View style={{
                    marginTop: dimensions.height * 0.021,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                }}>
                    <View style={{
                        width: '48%',
                        zIndex: 1000,
                    }}>
                        <Image
                            source={require('../assets/icons/smallEpicIcon.png')}
                            style={{
                                width: dimensions.width * 0.35,
                                height: dimensions.width * 0.35,
                                borderRadius: dimensions.height * 0.021,
                            }}
                        />

                        <TouchableOpacity
                            style={{
                                justifyContent: 'center',
                                alignItems: 'center',
                                backgroundColor: '#FFEB00',
                                width: dimensions.height * 0.07,
                                height: dimensions.height * 0.07,
                                borderRadius: dimensions.height * 0.5,
                                shadowColor: '#000',
                                shadowOffset: { width: -dimensions.width * 0.01, height: dimensions.height * 0.01 },
                                shadowOpacity: 0.7,
                                shadowRadius: 3.84,
                                elevation: 5,
                                marginVertical: dimensions.height * 0.025,
                            }}
                            onPress={() => {
                                Share.share({
                                    message: 'Join Epic Urban Merc Ur Highlights! Discover vibrant places in Germany with Kira.',
                                });
                            }}
                        >
                            <Image
                                source={require('../assets/icons/simpleShareIcon.png')}
                                style={{
                                    width: dimensions.height * 0.031,
                                    height: dimensions.height * 0.031,
                                }}
                                resizeMode='contain'
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={{
                        width: '48%',
                        height: '100%',
                    }}>
                        <Image
                            source={require('../assets/images/epicWWithBlue.png')}
                            style={{
                                width: dimensions.width * 0.7,
                                height: dimensions.height * 0.4,
                                position: 'absolute',
                                bottom: -dimensions.height * 0.05,
                                right: -dimensions.width * 0.19,
                            }}
                            resizeMode='contain'
                        />
                    </View>
                </View>
            </View>
        </View>
    );
};

export default EpicUrbanAboutMerc;
