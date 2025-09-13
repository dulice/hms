import React from "react";
import { ArrowDropDownCircle } from "@mui/icons-material";
import { pink } from "@mui/material/colors";
import { Box } from "@mui/material";

function SolutionStep(props) {
  return (
    <div className="about-text-step">
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box sx={{ color: pink[700] }}>
          <ArrowDropDownCircle />
        </Box>
        <span className="about-text-sTitle">{props.title}</span>
      </Box>
      <p className="about-text-description">{props.description}</p>
    </div>
  );
}

export default SolutionStep;
