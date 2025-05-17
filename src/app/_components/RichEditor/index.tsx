import isHotkey from "is-hotkey";
import React, { useCallback, useMemo } from "react";
import { Control, Controller, RegisterOptions } from "react-hook-form";
import { createEditor } from "slate";
import { withHistory } from "slate-history";
import { Editable, Slate, withReact } from "slate-react";
import { resetNodes, slate_deserialize, slate_serialize } from "./func";
import {
  BlockButton,
  Element,
  HOTKEYS,
  Leaf,
  LinkButton,
  MarkButton,
  toggleMark,
  Toolbar,
  withInlines,
} from "./utils";

interface RichEditorInterface {
  name: string;
  control: Control;
  rules?: RegisterOptions;
  defaultValue?: any;
  serialize?: "plaintext" | "html" | "json";
}

const RichEditor: React.FC<RichEditorInterface> = ({
  name,
  control,
  rules,
  defaultValue,
  serialize = "json",
}) => {
  const renderElement = useCallback((props: any) => <Element {...props} />, []);
  const renderLeaf = useCallback((props: any) => <Leaf {...props} />, []);
  const editor = useMemo(
    () => withHistory(withInlines(withReact(createEditor()))),
    [],
  );
  const initialValue = useMemo(() => {
    resetNodes(editor, { nodes: slate_deserialize(defaultValue) });
    return defaultValue || "<p>Enter content here</p>";
  }, [defaultValue]);

  return (
    <div>
      <Controller
        name={name}
        control={control}
        rules={rules}
        defaultValue={initialValue}
        render={({
          field: { onChange, onBlur, value },
          fieldState: { error },
        }) => {
          return (
            <>
              <Slate
                editor={editor}
                initialValue={slate_deserialize(value)}
                onChange={(value) => {
                  const isAstChange = editor.operations.some(
                    (op: any) => "set_selection" !== op.type,
                  );
                  if (isAstChange) {
                    let FinaleValue: any = value;
                    if (serialize == "html") {
                      // serialize to html
                      FinaleValue = slate_serialize(FinaleValue);
                    }
                    onChange(FinaleValue || null);
                  }
                }}
              >
                <Toolbar>
                  <MarkButton format="bold" icon="fa-bold" />
                  <MarkButton format="italic" icon="fa-italic" />
                  <MarkButton format="underline" icon="fa-underline" />
                  <MarkButton format="code" icon="fa-code" />
                  <LinkButton icon="fa-link" />
                  <BlockButton format="heading-one" icon="fa-1" />
                  <BlockButton format="heading-two" icon="fa-2" />
                  <BlockButton format="block-quote" icon="fa-quote-left" />
                  <BlockButton format="numbered-list" icon="fa-list-ol" />
                  <BlockButton format="bulleted-list" icon="fa-list-ul" />
                  <BlockButton format="left" icon="fa-align-left" />
                  <BlockButton format="center" icon="fa-align-center" />
                  <BlockButton format="right" icon="fa-align-right" />
                  <BlockButton format="justify" icon="fa-align-justify" />
                </Toolbar>
                <Editable
                  onBlur={onBlur}
                  style={{ overflowWrap: "anywhere" }}
                  className="rich-editor focus:ring-main-500 mb-0.5 h-96 max-h-96 w-full overflow-x-hidden overflow-y-auto rounded-lg border-none bg-gray-700 p-2.5 px-3 py-2 pr-10 text-base text-gray-700 ring-1 ring-transparent outline-none dark:text-white"
                  renderElement={renderElement}
                  renderLeaf={renderLeaf}
                  placeholder="Enter content here..."
                  spellCheck
                  onKeyDown={(event) => {
                    for (const hotkey in HOTKEYS) {
                      if (isHotkey(hotkey, event as any)) {
                        event.preventDefault();
                        const mark = HOTKEYS[hotkey];
                        toggleMark(editor, mark);
                      }
                    }
                  }}
                />
              </Slate>
              {error && (
                <span
                  className="mt-0.5 mb-2.5 block text-xs font-medium tracking-wider text-red-500 underline decoration-dotted underline-offset-4"
                  dangerouslySetInnerHTML={{
                    __html: error.message || "Error encountered with the input",
                  }}
                ></span>
              )}
            </>
          );
        }}
      />
    </div>
  );
};

export default RichEditor;
