#!/bin/sh
# Run inside ~/Documents/GitHub/tooba (and tooba-capacitor). Review every hit by hand.
echo "== tracked sensitive file types =="; git ls-files | grep -Ei '\.(jks|keystore|p12|pem|env)$|keystore|google-services|local\.properties|\.dev\.vars'
echo "== history: sensitive files ever committed =="; git log --all --name-only --pretty=format: | sort -u | grep -Ei '\.(jks|keystore|p12|pem|env)$|keystore|\.dev\.vars'
echo "== keyword hits in tracked files =="; git grep -nEi 'private[_ ]?key|secret|api[_-]?key|password|storePassword|keyPassword|VAPID|token' -- . ':!*.html' | head -50
echo "== keyword hits in history (names only) =="; git log --all -G'storePassword|keyPassword|PRIVATE KEY|VAPID_PRIVATE' --oneline | head
