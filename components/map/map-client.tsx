"use client";

import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("./leafletmap"), {
  ssr: false,
});

export default LeafletMap;