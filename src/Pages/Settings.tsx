import { useState } from "react";
import Input from "../Components/Input";

export default function Settings() {
  const [data, setData] = useState({
    lat: 0,
    lon: 0,
    test: "",
  });

  return (
    <div className="flex gap-3">
      <Input
        label="Latitute"
        value={data.lat}
        type="number"
        onChange={(value) => {
          setData({
            ...data,
            lat: +value,
          });
        }}
      />
      <Input
        label="Longitute"
        value={data.lat}
        type="number"
        onChange={(value) => {
          setData({
            ...data,
            lon: +value,
          });
        }}
      />
      <Input
        label="Test"
        value={data.test}
        onChange={(value) => {
          setData({
            ...data,
            test: value,
          });
        }}
      />
    </div>
  );
}
