import { useEffect, useRef, useState } from "react";
import XMLParser from "react-xml-parser";
import "./App.css";

function App() {
  const inputRef = useRef(null);

  const [attempts, setAttempts] = useState(null);

  const [xml, setXml] = useState(null);
  useEffect(() => {
    if (xml) {
      setAttempts(xml.getElementsByTagName("AttemptHistory")[0]);
    }
  }, [xml]);

  const [fileContent, setFileContent] = useState("");
  useEffect(() => {
    setXml(new XMLParser().parseFromString(fileContent));
  }, [fileContent]);

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    setFileContent(reader.result);
  });

  function uploadFile() {
    console.log("file uploaded");

    if (inputRef.current.files) {
      const file = inputRef.current.files[0];
      reader.readAsText(file);
    }
  }

  return (
    <>
      <input
        type="file"
        name="file"
        id="fileUpload"
        accept=".xml,.lss"
        onChange={uploadFile}
        ref={inputRef}
      />
      {attempts && (
        <ul className="attempts">
          {attempts.children.map((row) => (
            <li key={row.attributes.id}>
              <span className="start">{row.attributes.started}</span>
              &nbsp;→&nbsp;
              <span className="end">{row.attributes.ended}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default App;
