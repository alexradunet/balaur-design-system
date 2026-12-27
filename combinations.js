/* Basm · the colour combinations the guide offers. Only the guide needs this file.

   These are the four-colour combinations in Sanzo Wada's "A Dictionary of Color Combinations" (108 of them)
   that stay readable in Basm: every text at least 4.5 to 1 against its background, and the dragon visible on every tile.
   Each row: number, sun, forest, carmine, lavender, then the text colour on sun, on carmine and on lavender.

   Colour values: github.com/mattdesl/dictionary-of-colour-combinations, from data compiled by Dain M. Blodorn Kim. MIT licence. */
var COMBINATIONS = [
  [242,["#F37F94","Eosine Pink"],["#111314","Black"],["#AE5224","Burnt Sienna"],["#1A7444","Diamine Green"],"forest","paper","paper"],
  [247,["#FFDD00","Apricot Yellow"],["#1C4286","Deep Lyons Blue"],["#00978D","Benzol Green"],["#BB7125","Raw Sienna"],"forest","ink","ink"],
  [249,["#D6B43E","Olive Ocher"],["#793327","Hay's Russet"],["#547076","Dark Medici Blue"],["#C2AE93","Ecru"],"forest","paper","ink"],
  [255,["#CAB356","Pyrite Yellow"],["#111314","Black"],["#BB7125","Raw Sienna"],["#78CDD0","Calamine BLue"],"forest","ink","ink"],
  [259,["#F8ED43","Lemon Yellow"],["#005B8D","Helvetia Blue"],["#099197","Green Blue"],["#A1A39A","Warm Gray"],"forest","ink","ink"],
  [263,["#EEB480","Pinkish Cinnamon"],["#34454C","Slate Color"],["#AE5224","Burnt Sienna"],["#B5DECC","Turquoise Green"],"forest","paper","ink"],
  [265,["#FFDD00","Apricot Yellow"],["#1E0E3F","Dull Violet Black"],["#D46D7A","Old Rose"],["#A6A159","Olive Yellow"],"forest","ink","ink"],
  [267,["#FDBF68","Cream Yellow"],["#006EB8","Blue"],["#00978D","Benzol Green"],["#F99D1B","Yellow Orange"],"ink","ink","ink"],
  [268,["#BCE4E5","Nile Blue"],["#253122","Deep Slate Olive"],["#BB7125","Raw Sienna"],["#B59392","Light Brown Drab"],"forest","ink","ink"],
  [269,["#BB7125","Raw Sienna"],["#111314","Black"],["#802626","Pale Burnt Lake"],["#A36AA5","Aconite Violet"],"forest","paper","ink"],
  [273,["#F9C1CE","Hermosa Pink"],["#7D133A","Pansy Purple"],["#A36752","Sudan Brown"],["#B6BFC1","Neutral Gray"],"forest","paper","ink"],
  [278,["#D6B43E","Olive Ocher"],["#004F46","Dusky Green"],["#437742","Cossack Green"],["#FDBF68","Cream Yellow"],"forest","paper","ink"],
  [279,["#EEA78C","Vinaceous Cinnamon"],["#12354E","Dark Tyrian Blue"],["#BB7125","Raw Sienna"],["#C2AE93","Ecru"],"forest","ink","ink"],
  [281,["#FFEFAE","Pale Lemon Yellow"],["#007190","Antwarp Blue"],["#00978D","Benzol Green"],["#96D1AA","Cobalt Green"],"forest","ink","ink"],
  [283,["#62C6BF","Venice Green"],["#802626","Pale Burnt Lake"],["#AB544D","Ochre Red"],["#719470","Chromium Green"],"forest","paper","ink"],
  [284,["#FFDD00","Apricot Yellow"],["#004F46","Dusky Green"],["#00B49B","Sea Green"],["#E2625E","Eugenia Red"],"forest","ink","ink"],
  [289,["#F8ED43","Lemon Yellow"],["#1E0E3F","Dull Violet Black"],["#40456A","Violet Blue"],["#C7D14F","Light Green Yellow"],"forest","paper","ink"],
  [290,["#FFEFAE","Pale Lemon Yellow"],["#6D4145","Vistoris Lake"],["#555832","Lincoln Green"],["#96D1AA","Cobalt Green"],"forest","paper","ink"],
  [295,["#FFF200","Yellow"],["#1E0E3F","Dull Violet Black"],["#006EB8","Blue"],["#FDBF68","Cream Yellow"],"forest","paper","ink"],
  [296,["#D8A37B","Ochraceous Salmon"],["#34454C","Slate Color"],["#71502F","Pale Raw Umber"],["#F5ECC2","Sulpher Yellow"],"ink","paper","ink"],
  [298,["#F8ED43","Lemon Yellow"],["#111314","Black"],["#BB7125","Raw Sienna"],["#F15A30","Peach Red"],"forest","ink","ink"],
  [303,["#F15A30","Peach Red"],["#253122","Deep Slate Olive"],["#FBE6A0","Naples Yellow"],["#B6BFC1","Neutral Gray"],"ink","ink","ink"],
  [307,["#B5B1D8","Grayish Lavender"],["#501345","Cotinga Purple"],["#CC1236","Carmine"],["#A36AA5","Aconite Violet"],"forest","paper","ink"],
  [309,["#F3A257","Golden Yellow"],["#40456A","Violet Blue"],["#064F6E","Vandar Poel's Blue"],["#F68C50","Apricot Orange"],"ink","paper","ink"],
  [313,["#FFF200","Yellow"],["#111314","Black"],["#CC1236","Carmine"],["#1A7444","Diamine Green"],"forest","paper","paper"],
  [321,["#F5ECC2","Sulpher Yellow"],["#253122","Deep Slate Olive"],["#97ACC8","Salvia Blue"],["#B59392","Light Brown Drab"],"forest","ink","ink"],
  [323,["#B2B73E","Citron Yellow"],["#111314","Black"],["#762C19","Madder Brown"],["#FDC57E","Cinnamon Buff"],"forest","paper","ink"],
  [325,["#E2B540","Yellow Ocher"],["#112F2C","Deep Slate Green"],["#DA525D","Eugenia Red"],["#FBE6A0","Naples Yellow"],"forest","ink","ink"],
  [329,["#FDBF68","Cream Yellow"],["#501345","Cotinga Purple"],["#34454C","Slate Color"],["#C0A9B3","Grayish Lavender"],"forest","paper","ink"],
  [332,["#F58E84","Coral Red"],["#253122","Deep Slate Olive"],["#004F46","Dusky Green"],["#CB2F43","Scarlet"],"forest","paper","paper"],
  [333,["#F8ED43","Lemon Yellow"],["#006EB8","Blue"],["#AE5224","Burnt Sienna"],["#96D1AA","Cobalt Green"],"ink","paper","ink"],
  [338,["#FCB315","Orange Yellow"],["#004F46","Dusky Green"],["#A62C37","Carmine Red"],["#C0A9B3","Grayish Lavender"],"forest","paper","ink"],
  [341,["#F48067","Grenadine Pink"],["#253122","Deep Slate Olive"],["#437742","Cossack Green"],["#A5C8D1","Light Glaucous Blue"],"forest","paper","ink"],
  [342,["#FDBF68","Cream Yellow"],["#253122","Deep Slate Olive"],["#986F2D","Orange Citrine"],["#F8B6BA","Corinthian Pink"],"forest","paper","ink"],
  [344,["#FDC57E","Cinnamon Buff"],["#111314","Black"],["#1C4286","Deep Lyons Blue"],["#A36AA5","Aconite Violet"],"forest","paper","ink"],
  [345,["#62C6BF","Venice Green"],["#793327","Hay's Russet"],["#6450A1","Blue Violet"],["#BCE4E5","Nile Blue"],"ink","paper","ink"]
];
