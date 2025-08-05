import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';

import React from 'react';
interface EpicRadialGradientBgProps {
    size: number;
    style?: object;
    zIndex?: number;
}

const EpicRadialGradientBg: React.FC<EpicRadialGradientBgProps> = ({ size, style, zIndex = 0 }) => (
    <Svg
        style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: size,
            height: size,
            zIndex,
            ...style,
        }}
    >
        <Defs>
            <RadialGradient
                id="blueRadial"
                cx="50%" cy="50%" r="50%"
                fx="50%" fy="50%"
            >
                <Stop offset="0%" stopColor="#2861b6" stopOpacity="1" />
                <Stop offset="60%" stopColor="#6eaaff" stopOpacity="0.85" />
                <Stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
            </RadialGradient>
        </Defs>
        <Circle
            cx="50%"
            cy="50%"
            r="50%"
            fill="url(#blueRadial)"
        />
    </Svg>
);

export default EpicRadialGradientBg;