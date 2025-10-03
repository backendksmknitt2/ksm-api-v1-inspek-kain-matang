###################
# BUILD FOR PRODUCTION
###################

FROM node:18-slim As build

WORKDIR /usr/src/app

COPY package*.json ./
COPY migration ./migration
# COPY node_modules ./node_modules
# COPY dist ./dist

# In order to run `npm run build` we need access to the Nest CLI which is a dev dependency. In the previous development stage we ran `npm ci` which installed all dependencies, so we can copy over the node_modules directory from the development image
#RUN npm install --silent --ignore-scripts

COPY --chown=node:node . .
# RUN npm install -g npm
# Run the build command which creates the production bundle
# RUN npm run build

###################
# PRODUCTION
###################

FROM node:18-slim As production

# Copy the bundled code from the build stage to the production image
COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/public ./public
COPY --from=build /usr/src/app/migration ./migration

# Start the server using the production build
CMD [ "node", "dist/main.js" ]
