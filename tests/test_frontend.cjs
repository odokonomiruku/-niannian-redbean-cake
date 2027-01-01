/* Node.js built-in test runner; tests browser-facing logic using minimal DOM doubles. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = fs.readFileSync(path.resolve(__dirname, "../public/js/main.js"), "utf8");
function simulate(iso) {
  const node = () => {
    const classes = new Set(), handlers = {}, attrs = {};
    return {
      classList: {add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c), toggle: (c, force) => {
        const on = force === undefined ? !classes.has(c) : force;
        if (on) classes.add(c); else classes.delete(c);
        return on;
      }},
      addEventListener: (type, fn) => {handlers[type] = fn;},
      setAttribute: (key, value) => {attrs[key] = value;},
      querySelectorAll: () => [],
      focus() {}, handlers, attrs
    };
  };
  const status = Object.assign(node(), {dataset:{timezone:"Asia/Taipei",days:"1,2,3,4,5",start:"14:00",end:"18:00"},textContent:"休息中"});
  const nav = node(), button = node(), root = node();
  const document = {documentElement: root, querySelector: key => ({".menu-toggle":button,"#site-nav":nav,"#business-status":status})[key],querySelectorAll:()=>[],addEventListener(){}};
  class FakeDate extends Date {constructor(){super(iso)}}
  vm.runInNewContext(source, {document, window:{matchMedia:()=>({matches:true})}, Intl, Date:FakeDate, setInterval(){}});
  return {status, nav, button};
}
test("Taipei time boundaries", () => {
  for(const [iso, label] of [
    ["2027-01-04T05:59:00Z","休息中"],
    ["2027-01-04T06:00:00Z","營業中"],
    ["2027-01-08T09:59:00Z","營業中"],
    ["2027-01-08T10:00:00Z","休息中"],
    ["2027-01-09T07:00:00Z","休息中"]
  ]) assert.equal(simulate(iso).status.textContent,label);
});
test("Mobile menu toggle", () => {
  const {nav,button}=simulate("2027-01-04T06:00:00Z");
  button.handlers.click();
  assert.equal(button.attrs["aria-expanded"],"true");
  assert.equal(nav.classList.contains("open"),true);
  button.handlers.click();
  assert.equal(button.attrs["aria-expanded"],"false");
  assert.equal(nav.classList.contains("open"),false);
});
