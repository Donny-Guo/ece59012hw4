# Weather App

Submitted by: Dongping Guo (dg360)

This weather app lets users to get the current and forecast weather conditions by entering the zip code. The backend Express server runs at http://localhost:4000.

## Video Walkthrough

Here's a walkthrough of this app:

<img src="walkthrough.gif" title='Video Walkthrough' width='' alt='Video Walkthrough'/>

GIF created with [LICEcap](https://www.cockos.com/licecap/).



## Get Started

1. Get an API key from https://www.weatherapi.com/
2. Copy contents of `mobile/.env.example` to a new file `mobile/.env.local`, and paste your API key in the first line `EXPO_PUBLIC_API_KEY="your-api-key"`
3. Install express server dependencies: `cd backend`, then `npm install`
4. Start backend server: make sure you are under `backend` directory and then `npm run dev`
5. Install React Native dependencies: open up another terminal, `cd mobile` and then `npm install`
6. Start the React Native app: make sure you are under `mobile` directory, then `npm start` and follow the instruction to open the app (press "i" for iOS, press "a" for Android)



## License

    Copyright [2025] [Dongping Guo (Donny)]
    
    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at
    
        http://www.apache.org/licenses/LICENSE-2.0
    
    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.