let input = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" }
]

import _ from 'lodash';


const unique = _.uniqBy(input, 'id');   
console.log(unique)
