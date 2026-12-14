FROM node:22-bookworm-slim

WORKDIR /app

COPY package*.json ./
# npm silently skips optional native packages when a download fails:
# retry until Hardhat's native bindings are really there.
RUN --mount=type=cache,target=/root/.npm for i in 1 2 3; do \
      npm install --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000 \
      && node -e "require('@nomicfoundation/edr'); require('@nomicfoundation/solidity-analyzer')" \
      && exit 0; \
      echo "Native bindings missing, retrying ($i)..."; rm -rf node_modules package-lock.json; \
    done; exit 1

COPY hardhat.config.js ./
COPY contracts ./contracts
COPY scripts ./scripts
RUN npx hardhat compile

EXPOSE 8545

# Start a local test chain, wait until it answers, then deploy the Escrow contract.
CMD ["sh", "-c", "npx hardhat node --hostname 0.0.0.0 & until node -e \"fetch('http://127.0.0.1:8545',{method:'POST',headers:{'content-type':'application/json'},body:'{\\\"jsonrpc\\\":\\\"2.0\\\",\\\"method\\\":\\\"eth_chainId\\\",\\\"params\\\":[],\\\"id\\\":1}'}).then(()=>process.exit(0),()=>process.exit(1))\"; do sleep 1; done; npm run deploy:local; wait"]
