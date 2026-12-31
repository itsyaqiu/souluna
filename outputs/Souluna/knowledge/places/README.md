# City lists

These scripts made `src/china.json`, `src/usa.json` and `src/world.json`. They were run once, in a folder with the downloaded source files, in this order: `cn.py`, `us_zh.py`, `us.py`, `pack.py`, `world_zh.py`, `world.py`. The downloads are not in this repository.

| Used for | Source | Terms |
|---|---|---|
| Coordinates, US names and time zones | [GeoNames](https://download.geonames.org/export/dump/): `CN.zip` in `g/CN`, `cities500.zip` in `x`, `admin1CodesASCII.txt`, `admin2Codes.txt` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| US incorporated places | [US Census 2025 Gazetteer, places](https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_Gaz_place_national.zip) in `x` | Public domain |
| Chinese provinces, cities and counties | [Administrative-divisions-of-China](https://github.com/modood/Administrative-divisions-of-China): `provinces.json`, `cities.json` saved as `cn_cities.json`, `areas.json` | WTFPL |
| Chinese names of large US cities and cities elsewhere, a few new Chinese cities | [Wikidata](https://www.wikidata.org/) | CC0 |

`seats.json` (city seats), `wd.json` (new cities), `en_fix.json` (spellings) and `states.json` were corrected by hand. `us_zh2.json` is the cleaned output of `us_zh.py`. Python needs `pypinyin`.

`world.json` holds places with 50,000 people or more, capitals, and the five largest places of each country or region. Its Chinese names come from Wikidata, then from the names GeoNames lists for places over 150,000. They were spot-checked, not reviewed one by one, and were converted to simplified characters between the two scripts. Country names come from the browser's own list.

`cn.py` leaves out urban districts except in the four municipalities, since they share the city's position closely enough for a chart. `src/test-places.cjs` checks the result.
