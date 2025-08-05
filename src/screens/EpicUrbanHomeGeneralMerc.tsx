type drawHomeScreenTab = 'Epic Home' | 'Epic Gallery' | 'Epic Saved' | 'Epic Info' | 'Recomended Place';
import EpicUrbanPlace from '../components/EpicUrbanPlace';
import epicNavTabUrban from '../components/epicNavTabUrban';
import epicUrbanRecomendedPlaces from '../epicUrbanDataMerc/epicUrbanRecomendedPlaces';
import React, { useEffect, useRef, useState } from 'react';
import { XCircleIcon } from 'react-native-heroicons/outline';
import {
  TouchableOpacity,
  Text,
  Dimensions,
  View,
  ImageBackground,
  Image,
  Platform,
  SafeAreaView,
} from 'react-native';

const basicWidth = 0.921034242;

import EpicUrbanAboutMerc from './EpicUrbanAboutMerc';
import { ScrollView } from 'react-native-gesture-handler';
import EpicUrbanRecomendedPlaceMerc from './EpicUrbanRecomendedPlaceMerc';


const EpicUrbanHomeGeneralMerc: React.FC = () => {

  const scrollRef = useRef<ScrollView>(null);
  const [isEpicMapOpened, setIsEpicMapOpened] = useState(false);
  const [epicRecomendedPlace, setEpicRecomendedPlace] = useState(epicUrbanRecomendedPlaces[Math.floor(Math.random() * epicUrbanRecomendedPlaces.length)]);
  
  const [isFullEpicPlace, setIsFullEpicPlace] = useState(false);
  
  const [showFact, setShowFact] = useState(false);
  const [epicOpenedPage, setEpicOpenedPage] = useState<drawHomeScreenTab>('Epic Home');
  
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    if (!isFullEpicPlace && scrollRef.current) {
      scrollRef.current.scrollTo({ y: 0, animated: true });
    }
  }, [isFullEpicPlace]);

  let epicContentUrban: React.ReactNode = null;

  function renderEpicHomeContent() {
    return (
      <SafeAreaView style={[
        styles.epicSafeAreaUrban,
        {
          width: dimensions.width,
          marginTop: Platform.OS === 'ios' ? 0 : dimensions.height * 0.03,
        }
      ]}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{ paddingBottom: dimensions.height * 0.085423 }}
          scrollEnabled={isFullEpicPlace}
          showsVerticalScrollIndicator={false}
        >
          <ImageBackground
            source={require('../assets/images/epicAppPreviewTopBg.png')}
            style={[
              styles.epicHeaderBgUrban,
              {
                width: dimensions.width * basicWidth,
                height: dimensions.height * 0.23,
                paddingHorizontal: dimensions.width * 0.0190312,
              }
            ]}
            resizeMode='stretch'
          >
            <View style={[
              styles.epicHeaderLeftUrban,
              { paddingVertical: dimensions.height * 0.0100123 }
            ]}>
              <Image
                source={require('../assets/icons/smallEpicIcon.png')}
                style={{
                  width: dimensions.height * 0.127,
                  height: dimensions.height * 0.127,
                  borderRadius: dimensions.height * 0.021,
                }}
              />
              <Text style={[
                styles.epicHeaderTextUrban,
                {
                  fontSize: dimensions.width * 0.03,
                  marginTop: dimensions.height * 0.005,
                  marginLeft: dimensions.width * 0.01,
                }
              ]}>
                Ready to discover the most interesting places and create your own collection of memories?
              </Text>
            </View>
            <View style={styles.epicHeaderRightUrban}>
              <Image
                source={require('../assets/images/epicWImage.png')}
                style={{
                  width: dimensions.width * 0.4,
                  height: dimensions.height * 0.28,
                  position: 'absolute',
                  bottom: -dimensions.height * 0.05,
                }}
                resizeMode='contain'
              />
            </View>
          </ImageBackground>

          <View style={[
            styles.epicRecommendRowUrban,
            {
              width: dimensions.width * basicWidth,
              marginVertical: dimensions.height * 0.025,
            }
          ]}>
            <Text style={[
              styles.epicRecommendTitleUrban,
              { fontSize: dimensions.width * 0.05 }
            ]}>
              Recomended place
            </Text>
            <TouchableOpacity
              onPress={() => setEpicOpenedPage('Recomended Place')}
              style={[
                styles.epicRecommendBtnUrban,
                {
                  borderRadius: dimensions.width * 0.5,
                  width: dimensions.width * 0.15,
                  height: dimensions.width * 0.15,
                }
              ]}
            >
              <Image
                source={require('../assets/icons/doubleChevronsIcon.png')}
                style={{
                  width: dimensions.width * 0.05,
                  height: dimensions.width * 0.05,
                }}
                resizeMode='contain'
              />
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: -dimensions.height * 0.01 }}>
            {isFullEpicPlace && (
              <TouchableOpacity
                onPress={() => setIsFullEpicPlace(false)}
                style={[
                  styles.epicCloseBtnUrban,
                  {
                    borderRadius: dimensions.width * 0.5,
                    width: dimensions.width * 0.12,
                    height: dimensions.width * 0.12,
                    top: dimensions.height * 0.05,
                    left: dimensions.width * 0.059,
                    shadowOffset: { width: -dimensions.width * 0.01, height: dimensions.height * 0.01 },
                  }
                ]}
              >
                <XCircleIcon
                  color="#000"
                  size={dimensions.width * 0.07}
                />
              </TouchableOpacity>
            )}
            <EpicUrbanPlace
              setShowFact={setShowFact}
              isFullEpicPlace={isFullEpicPlace}
              setIsFullEpicPlace={setIsFullEpicPlace}
              epicPlaceFromHome={epicRecomendedPlace}
              isEpicMapOpened={isEpicMapOpened}
              setIsEpicMapOpened={setIsEpicMapOpened}
              showFact={showFact}
              epicOpenedPage={epicOpenedPage}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (epicOpenedPage === 'Epic Home') {
    epicContentUrban = renderEpicHomeContent();
  } else if (epicOpenedPage === 'Epic Info') {
    epicContentUrban = <EpicUrbanAboutMerc />;
  } else if (
    epicOpenedPage === 'Recomended Place' ||
    epicOpenedPage === 'Epic Saved' ||
    epicOpenedPage === 'Epic Gallery'
  ) {
    epicContentUrban = (
      <EpicUrbanRecomendedPlaceMerc
        setEpicOpenedPage={setEpicOpenedPage}
        epicOpenedPage={epicOpenedPage}
      />
    );
  }

  return (
    <View style={[
      styles.epicRootUrban,
      { height: dimensions.height }
    ]}>
      <ImageBackground
        source={require('../assets/images/epicBackImg.png')}
        style={[
          styles.epicBgUrban,
          {
            width: dimensions.width,
            height: dimensions.height,
          }
        ]}
        resizeMode="cover"
      />
      {epicContentUrban}
      <View style={[
        styles.epicBottomBarUrban,
        {
          paddingHorizontal: dimensions.width * 0.0555,
          width: dimensions.width * basicWidth,
          bottom: dimensions.height * 0.04,
          height: dimensions.height * 0.12,
          borderRadius: dimensions.width * 0.05,
        }
      ]}>
        {epicNavTabUrban.map((button, idx) => (
          <TouchableOpacity
            key={idx}
            style={[
              styles.epicTabBtnUrban,
              {
                width: dimensions.height * 0.07,
                height: dimensions.height * 0.07,
                borderRadius: dimensions.height * 0.5,
                shadowOffset: { width: -dimensions.width * 0.01, height: dimensions.height * 0.01 },
              }
            ]}
            onPress={() => setEpicOpenedPage(button.epicUrbanIaneIcoP)}
          >
            <Image
              source={button.epicUrbanIcoImae}
              style={{
                width: dimensions.height * 0.031,
                height: dimensions.height * 0.031,
              }}
              resizeMode='contain'
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = {
  epicRootUrban: {
    width: '100%',
    backgroundColor: 'black',
    flex: 1,
  },
  epicBgUrban: {
    bottom: 0,
    right: 0,
    flex: 1,
    top: 0,
    position: 'absolute',
    left: 0,
  },
  epicSafeAreaUrban: {
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1,
  },
  epicHeaderBgUrban: {
    flexDirection: 'row',
    overflow: 'hidden',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  epicHeaderLeftUrban: {
    alignItems: 'center',
    height: '100%',
    justifyContent: 'space-between',
    width: '48%',
  },
  epicHeaderTextUrban: {
    color: '#fff',
    textAlign: 'left',
  },
  epicHeaderRightUrban: {
    width: '48%',
    height: '100%',
  },
  epicRecommendRowUrban: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  epicRecommendTitleUrban: {
    textAlign: 'left',
    fontWeight: 'bold',
    color: '#fff',
  },
  epicRecommendBtnUrban: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFEB00',
  },
  epicCloseBtnUrban: {
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowRadius: 3.84,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOpacity: 0.7,
    position: 'absolute',
    backgroundColor: '#FFEB00',
  },
  epicBottomBarUrban: {
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    elevation: 5,
    backgroundColor: '#003C8D',
    shadowRadius: 10,
    position: 'absolute',
    shadowColor: '#000',
    shadowOpacity: 0.7,
    shadowOffset: { width: 0, height: 0 },
    justifyContent: 'space-between',
  },
  epicTabBtnUrban: {
    elevation: 5,
    alignItems: 'center',
    shadowRadius: 3.84,
    backgroundColor: '#FFEB00',
    shadowColor: '#000',
    shadowOpacity: 0.7,
    justifyContent: 'center',
  },
};

export default EpicUrbanHomeGeneralMerc;