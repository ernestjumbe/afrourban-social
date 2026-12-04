import React from 'react';
import {Composition, Folder, Still} from 'remotion';
import {formats} from './brand/tokens';
import {SinglePost, singlePostSchema} from './templates/SinglePost';
import {Carousel, carouselSchema} from './templates/Carousel';
import {Reel, reelDuration, reelSchema} from './templates/Reel';
import {NewsReel, newsReelDuration, newsReelSchema} from './templates/NewsReel';
import {carouselDefault, newsReelDefault, reelDefault, singleDefault} from './defaults';
import {assertProps} from './strict';

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Instagram">
      {/* Single image post: one PNG/JPG */}
      <Still
        id="SinglePost"
        component={SinglePost}
        schema={singlePostSchema}
        defaultProps={singleDefault}
        calculateMetadata={({props}) => {
          assertProps(singlePostSchema, props, 'SinglePost');
          return {};
        }}
        {...formats.portrait}
      />

      {/* Carousel: one frame per slide, rendered as an image sequence */}
      <Composition
        id="Carousel"
        component={Carousel}
        schema={carouselSchema}
        defaultProps={carouselDefault}
        fps={1}
        durationInFrames={carouselDefault.slides.length}
        calculateMetadata={({props}) => {
          assertProps(carouselSchema, props, 'Carousel');
          return {durationInFrames: props.slides.length};
        }}
        {...formats.portrait}
      />

      {/* Reel / Story: MP4, length follows the number of questions */}
      <Composition
        id="Reel"
        component={Reel}
        schema={reelSchema}
        defaultProps={reelDefault}
        fps={30}
        durationInFrames={reelDuration(reelDefault)}
        calculateMetadata={({props}) => {
          assertProps(reelSchema, props, 'Reel');
          return {durationInFrames: reelDuration(props)};
        }}
        {...formats.vertical}
      />

      {/* News reel: MP4, length follows the number of beats */}
      <Composition
        id="NewsReel"
        component={NewsReel}
        schema={newsReelSchema}
        defaultProps={newsReelDefault}
        fps={30}
        durationInFrames={newsReelDuration(newsReelDefault)}
        calculateMetadata={({props}) => {
          assertProps(newsReelSchema, props, 'NewsReel');
          return {durationInFrames: newsReelDuration(props)};
        }}
        {...formats.vertical}
      />
    </Folder>
  );
};
