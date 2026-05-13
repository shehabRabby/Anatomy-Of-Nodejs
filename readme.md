

                            Project Setup

npm init -y
npm i -g typescript // globaly install
tsc --init
npm install -D @types/node


tsconfig.json:

    uncomment
    "rootDir": "./src",
    "outDir": "./dist",


    "module": "esnext",
    "target": "esnext",
    "types": ["node"],
    "moduleResolution": "bundler",

package.json: remove
     "type": "commonjs",


npm i -D tsx

  "scripts": {
    "dev": "tsx watch ./src/index.ts"
  },