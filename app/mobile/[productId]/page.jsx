import React from "react";

export default function page({ params }) {
  const paramsData = React.use(params);
  return <div>{paramsData.productId}</div>;
}
