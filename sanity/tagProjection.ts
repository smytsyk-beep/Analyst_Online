// Keep the string[] contract for both the website and CSV export.
export const tagProjection = `"tags": select(
 tagsMigrated == true || defined(tagRefs) => array::compact(coalesce(tagRefs[]{
 "label": coalesce(select(
 ^.locale == "ua" => @->translations.ua,
 ^.locale == "ru" => @->translations.ru,
 ^.locale == "ro" => @->translations.ro,
 ^.locale == "en" => @->translations.en
 ), @->title)
 }[].label, [])),
 coalesce(tags, [])
)`;
