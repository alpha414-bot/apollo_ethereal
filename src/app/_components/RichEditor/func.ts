import escapeHtml from "escape-html";
import _ from "lodash";
import { Editor, Point, Text, Transforms, Node } from "slate";
import { jsx } from "slate-hyperscript";

export const isUrl = (url: string): boolean => {
  const pattern =
    /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;
  // const pattern = new RegExp("^(?:[a-z]+:)?//", "i");
  return pattern.test(encodeURI(url));
};
// function to strip html tags css classes and everything else
const stripHtml = (text?: string) => {
  if (typeof text === "string") {
    const regex = /(<([^>]+)>)/gi;
    const result = (text || ("" as string)).replace(regex, "");
    return (result as string).toString().trim();
  }
};
const ELEMENT_TAGS: object = {
  A: (el: any) => ({ type: "link", url: el.getAttribute("href") }),
  BLOCKQUOTE: () => ({ type: "quote" }),
  H1: () => ({ type: "heading-one" }),
  H2: () => ({ type: "heading-two" }),
  H3: () => ({ type: "heading-three" }),
  H4: () => ({ type: "heading-four" }),
  H5: () => ({ type: "heading-five" }),
  H6: () => ({ type: "heading-six" }),
  IMG: (el: any) => ({ type: "image", url: el.getAttribute("src") }),
  LI: () => ({ type: "list-item" }),
  OL: () => ({ type: "numbered-list" }),
  P: () => ({ type: "paragraph" }),
  PRE: () => ({ type: "code" }),
  UL: () => ({ type: "bulleted-list" }),
};
// COMPAT: `B` is omitted here because Google Docs uses `<b>` in weird ways.
const TEXT_TAGS = {
  CODE: () => ({ code: true }),
  DEL: () => ({ strikethrough: true }),
  EM: () => ({ italic: true }),
  I: () => ({ italic: true }),
  S: () => ({ strikethrough: true }),
  STRONG: () => ({ bold: true }),
  U: () => ({ underline: true }),
};

export const slate_serialize = (node: any) => {
  if (node) {
    return _.join(
      node?.map((item: any) => __serialize(item)),
      "",
    );
  }
  return "";
};
const __serialize = (Node: any) => {
  if (Text.isText(Node)) {
    let string = escapeHtml(Node.text);
    const node = Node as any;
    if (node.bold) {
      string = `<strong>${string}</strong>`;
    }
    if (node.italic) {
      string = `<i>${string}</i>`;
    }
    if (node.underline) {
      string = `<u>${string}</u>`;
    }
    if (node.code) {
      string = `<code>${string}</code>`;
    }
    return string;
  }

  const children = Node?.children.map((n: any) => __serialize(n)).join("");
  let style: string = "";
  let url, children_url: any;
  if (Node.align) {
    style = ` style='text-align: ${Node.align};'`;
  }
  switch (Node.type) {
    case "bold":
      return `<strong>${children}</strong>`;
    case "italic":
      return `<i>${children}</i>`;
    case "underline":
      return `<u>${children}</u>`;
    case "code":
      return `<code>${children}</code>`;
    case "heading-one":
      return `<h1${style}>${children}</h1>`;
    case "heading-two":
      return `<h2${style}>${children}</h2>`;
    case "block-quote":
      return `<blockquote${style}><p>${children}</p></blockquote>`;
    case "numbered-list":
      return `<ol>${children}</ol>`;
    case "bulleted-list":
      return `<ul>${children}</ul>`;
    case "list-item":
      return `<li${style}>${children}</li>`;
    case "paragraph":
      return `<p${style}>${children}</p>`;
    case "link":
      url = escapeHtml(stripHtml(Node.url));
      children_url = escapeHtml(stripHtml(children));
      if (isUrl(children_url)) {
        url = children_url;
      }
      return `<a href="${url}">${children}</a>`;
    default:
      return children;
  }
};

export const slate_deserialize = (html: any) => {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const fragment = __deserialize(parsed.body);
  return fragment;
};
const __deserialize = (el: any): any => {
  if (el?.nodeType === 3) {
    return el?.textContent;
  } else if (el?.nodeType !== 1) {
    return null;
  } else if (el?.nodeName === "BR") {
    return "\n";
  }

  const { nodeName } = el;
  let parent = el;

  if (
    nodeName === "PRE" &&
    el.childNodes[0] &&
    el.childNodes[0].nodeName === "CODE"
  ) {
    parent = el.childNodes[0];
  }
  let children = Array.from(parent.childNodes).map(__deserialize).flat();

  if (children.length === 0) {
    children = [{ text: "" }];
  }

  if (el.nodeName === "BODY") {
    return jsx("fragment", {}, children);
  }

  if ((ELEMENT_TAGS as any)[nodeName]) {
    const attrs = (ELEMENT_TAGS as any)[nodeName](el);
    // attrs.align = "center";
    const alignment = el?.style?.textAlign;
    if (alignment) {
      attrs.align = alignment;
    }
    return jsx("element", attrs, children);
  }

  if ((TEXT_TAGS as any)[nodeName]) {
    const attrs = (TEXT_TAGS as any)[nodeName](el);
    return children.map((child) => jsx("text", attrs, child));
  }

  return children;
};


export const resetNodes = (
  editor: Editor,
  options: {
    nodes?: Node | Node[];
    at?: Location;
  } = {},
): void => {
  const cachedSelection = editor.selection;
  const children = [...editor.children];
  for (let i = 0; i < children.length; i++) {
    const node = children[i];
    editor.apply({ type: "remove_node", path: [0], node });
  }

  if (options.nodes) {
    const nodes = Node.isNode(options.nodes)
      ? [options.nodes]
      : options.nodes;
    for (let i = 0; i < nodes.length; i++) {
      editor.apply({ type: "insert_node", path: [i], node: nodes[i] });
    }
  }

  if (editor.children.length === 0) {
    editor.apply({
      type: "insert_node",
      path: [0],
      node: { type: "paragraph", children: [{ text: "" }] } as any,
    });
  }

  if (
    cachedSelection &&
    Point.isBefore(cachedSelection.anchor, Editor.end(editor, []))
  ) {
    Transforms.select(editor, cachedSelection);
    return;
  }
  Transforms.select(editor, Editor.end(editor, []));
};