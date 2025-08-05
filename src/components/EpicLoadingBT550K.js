import { WebView } from 'react-native-webview';

import { View, Dimensions } from 'react-native';
import React from 'react';
const EpicLoadingBT550K = () => {
  const epicHtmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            margin: 0;
            padding: 0;
            background: transparent;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100vw;
            height: 100vh;
          }
        </style>
    </head>
    <body>
        <svg version="1.1" id="L4" xmlns="http://www.w3.org/2000/svg" x="0" y="0" width="48" height="48" viewBox="0 0 100 100" xml:space="preserve">
          <g stroke="#FFEB00" stroke-width="10" stroke-linecap="round">
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(0 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".1" />
            </line>
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(45 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".2" />
            </line>
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(90 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".3" />
            </line>
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(135 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".4" />
            </line>
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(180 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".5" />
            </line>
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(225 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".6" />
            </line>
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(270 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".7" />
            </line>
            <line x1="75" y1="50" x2="95" y2="50" transform="rotate(315 50 50)">
              <animate attributeName="opacity" dur="0.8s" values="0;1;0" repeatCount="indefinite" begin=".8" />
            </line>
          </g>
        </svg>
    </body>
    </html>
    `;

  return (
    <View style={{
      borderRadius: 25,
      alignSelf: 'center',
      backgroundColor: 'transparent',
      overflow: 'hidden',
      height: 48,
      width: 48,
    }}>
      <WebView
        source={{ html: epicHtmlContent }}
        style={{
          width: 48,
          height: 48,
          backgroundColor: 'transparent',
        }}
        startInLoadingState={false}
        mediaPlaybackRequiresUserAction={false}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        scalesPageToFit={false}
        mixedContentMode="compatibility"
        allowsInlineMediaPlayback={true}
        domStorageEnabled={true}
        javaScriptEnabled={true}
        showsHorizontalScrollIndicator={false}
        bounces={false}
      />
    </View>
  );
};

export default EpicLoadingBT550K;