#!/usr/bin/env bash
# Scarica le immagini dal vecchio sito Odoo nelle cartelle giuste, già rinominate.
# Usa: dalla cartella principale del sito →  bash _strumenti/scarica-immagini.sh
# Va lanciato PRIMA di spegnere il vecchio sito.
set -e
OLD="http://emanuelearrigoni.top/web/image"
get() { mkdir -p "$(dirname "$2")"; echo "→ $2"; curl -fsSL "$OLD/$1" -o "$2"; }

get "website/1/favicon"                                                    images/favicon.ico

# Homepage
get "513-47367936/IMG_20261125_122808_512.webp"                            images/home/terra-incognita.webp
get "510-c159f86a/l4.webp"                                                 images/home/limbik-hein.webp
get "505-4f5bb557/auto_nosound_2.00_06_49_19.Immagine004.webp"             images/home/derive.webp
get "507-47462ec3/allestimento_3.webp"                                     images/home/nabors-7507.webp

# Terra Incognita
T=images/terra-incognita
N="emanuele%20arrigoni_terra%20incognita%20I_2025_UV%20print%20on%20dibond_140x129x5cm"
get "593-8fdfe097/$N.webp"         $T/terra-incognita-i-01.webp
get "599-ea4782ce/$N%20%281%29.webp" $T/terra-incognita-i-02.webp
get "598-87517ab4/$N%20%282%29.webp" $T/terra-incognita-i-03.webp
get "597-671df9a1/$N%20%283%29.webp" $T/terra-incognita-i-04.webp
get "595-19b31c9a/$N%20%284%29.webp" $T/terra-incognita-i-05.webp
get "596-6f7894b1/$N%20%285%29.webp" $T/terra-incognita-i-06.webp
get "594-7ae8201c/$N%20%286%29.webp" $T/terra-incognita-i-07.webp

N="emanuele%20arrigoni_stare%20into%20nothingness_2025_fine%20art%20print%20on%20pvc_63x80cm"
get "607-fa100d2c/$N.webp"         $T/stare-into-nothingness-01.webp
get "606-aea98536/$N%20%281%29.webp" $T/stare-into-nothingness-02.webp
get "605-12f09328/$N%20%282%29.webp" $T/stare-into-nothingness-03.webp
get "608-618cd0d4/$N%20%283%29.webp" $T/stare-into-nothingness-04.webp
get "609-3207466c/$N%20%284%29.webp" $T/stare-into-nothingness-05.webp

N="emanuele%20arrigoni_the%20emptiness%20is%20heavier%20than%20you%20think_2025_fine%20art%20print%20on%20pvc_63x80cm"
get "617-92a67e41/$N.webp"      $T/the-emptiness-is-heavier-01.webp
get "615-1ea7029a/$N%281%29.webp" $T/the-emptiness-is-heavier-02.webp
get "619-c9088ae3/$N%282%29.webp" $T/the-emptiness-is-heavier-03.webp
get "616-6004c848/$N%283%29.webp" $T/the-emptiness-is-heavier-04.webp
get "618-dd3c8d4a/$N%284%29.webp" $T/the-emptiness-is-heavier-05.webp

get "534-afbdad84/DSC04377.webp"                $T/terra-incognita-iii-01.webp
get "532-9055ee9a/DSC04192%202.webp"            $T/terra-incognita-iii-02.webp
get "536-531d67c1/IMG_20261125_122807_840.webp" $T/untitled-01.webp

echo "Fatto."
