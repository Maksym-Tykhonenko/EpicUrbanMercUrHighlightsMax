import EpicPageTitle from '../components/EpicPageTitle';
import {
    View,
    TouchableWithoutFeedback,
    Dimensions,
} from 'react-native';

const basicWidth = 0.921034242;
import React, { useState, useEffect } from 'react';
import EpicUrbanPlace from '../components/EpicUrbanPlace';


type EpicUrbanRecomendedPlaceMercProps = {
    setEpicOpenedPage: (page: string) => void;
    epicOpenedPage: string;
};

const EpicUrbanRecomendedPlaceMerc: React.FC<EpicUrbanRecomendedPlaceMercProps> = ({ setEpicOpenedPage, epicOpenedPage }) => {
    const [showFact, setShowFact] = useState(false);
    
    const [isFullEpicPlace, setIsFullEpicPlace] = useState(false);
    const [isEpicMapOpened, setIsEpicMapOpened] = useState(false);
    const dimensions = Dimensions.get('window');

    return (
        <TouchableWithoutFeedback onPress={() => {
            setShowFact(false);
        }}>
            <View style={{ flex: 1, }}>
                <EpicPageTitle
                    setIsFullEpicPlace={setIsFullEpicPlace}
                    isFullEpicPlace={isFullEpicPlace}
                    basicWidth={basicWidth}
                    epicOpenedPage={epicOpenedPage}
                    setEpicOpenedPage={setEpicOpenedPage}
                    dimensions={dimensions}
                />

                <EpicUrbanPlace
                    setShowFact={setShowFact}
                    showFact={showFact}
                    setIsFullEpicPlace={setIsFullEpicPlace}
                    epicOpenedPage={epicOpenedPage}
                    isEpicMapOpened={isEpicMapOpened}
                    setIsEpicMapOpened={setIsEpicMapOpened}
                    isFullEpicPlace={isFullEpicPlace}
                />

            </View>
        </TouchableWithoutFeedback>
    );
};

export default EpicUrbanRecomendedPlaceMerc;
