import fs from "fs";

const input = process.argv[2];
const d = JSON.parse(fs.readFileSync(input, "utf8"));

const fieldMap = (fields) => {
  const out = {};
  for (const x of fields || []) {
    const v = x.value;
    out[x.memoryKey] = v && typeof v === "object" && v.slug ? v.slug : v;
  }
  return out;
};

for (const s of d.page.sections) {
  console.log("\n#### " + s.name);
  console.log(JSON.stringify(fieldMap(s.content.fields), null, 2).slice(0, 800));
  for (const lst of s.content.lists || []) {
    console.log(" LIST", lst.listKey, (lst.items || []).length);
    (lst.items || []).forEach((item, i) => {
      const interesting = Object.fromEntries(
        Object.entries(fieldMap(item.fields)).filter(
          ([k, v]) =>
            v !== null &&
            v !== false &&
            v !== "" &&
            !/^buttonHas|^taglineHas/.test(k)
        )
      );
      console.log("  ", i, JSON.stringify(interesting).slice(0, 400));
    });
  }
}
