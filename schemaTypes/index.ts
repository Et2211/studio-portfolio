

import {navigation, page} from './navigation-page.js'
import {navGroup, navItem} from './navigation.js'


import {timeline, timelineItem} from './timeline.js'
import {imageWithDescription} from './imageWithDescription.js'
import {dynamicComponent} from './dynamicComponent.js'
import {carousel} from './carousel.js'
import {systemArchitecture, archNodeType, archEdgeType} from './systemArchitecture.js'


export const schemaTypes = [
  navigation,
  page,
  navGroup,
  navItem,
  timeline,
  timelineItem,
  imageWithDescription,
  dynamicComponent,
  carousel,
  systemArchitecture,
  archNodeType,
  archEdgeType,
];

export default schemaTypes;
