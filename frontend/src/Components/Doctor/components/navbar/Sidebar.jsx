import React from "react";
import { useState } from "react";
import { Menu, MenuItem, Sidebar } from "react-pro-sidebar";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { tokens } from "../../theme";
import { Edit, HomeOutlined, People } from "@mui/icons-material";

import { MenuOutlined } from "@mui/icons-material";

const Item = ({ title, to, icon, selected, setSelected }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <MenuItem
      active={selected === title}
      style={{
        color: colors.grey[100],
      }}
      className={selected === title ? "active" : ""}
      onClick={() => setSelected(title)}
      icon={icon}
      component={<Link to={to} />}>
      <Typography className="text-gray-500">{title}</Typography>
    </MenuItem>
  );
};

const Sidebar1 = () => {
  const Navigate = useNavigate();
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Dashboard");

  return (
    <Box>
      <Sidebar
        collapsed={isCollapsed}
        backgroundColor="transparent"
        style={{ height: "100vh" }}>
        <Menu
          iconShape="square"
          menuItemStyles={{
            button: {
              "&:hover": {
                backgroundColor: "#868dfb",
              },
            },
          }}>
          {/* LOGO AND MENU ICON */}
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlined /> : undefined}
            style={{
              margin: "10px 0 20px 0",
              color: colors.grey[100],
            }}>
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="15px">
                <Typography
                  variant="h3"
                  onClick={() => {
                    Navigate("/");
                  }}
                  color={colors.grey[100]}>
                  Doctor Panel
                </Typography>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlined />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <Item
              title="Doctor"
              to="/"
              icon={<HomeOutlined />}
              selected={selected}
              setSelected={setSelected}
            />

            <Item
              title="Patients"
              to="/Users"
              icon={<People />}
              selected={selected}
              setSelected={setSelected}
            />
            {/* <Item
              title="Enqiry"
              to="/Enquery"
              icon={<Message />}
              selected={selected}
              setSelected={setSelected}
            /> */}

            {/* <Item
              title="Ambulance Service"
              to="/ambulance"
              icon={<Message />}
              selected={selected}
              setSelected={setSelected}
            /> */}

            {/* <Item
              title="Add Doctor"
              to="/AddDoctor"
              icon={<Message />}
              selected={selected}
              setSelected={setSelected}
            /> */}

            <Item
              title=" Edit Profile"
              to="/editprofile"
              icon={<Edit />}
              selected={selected}
              setSelected={setSelected}
            />
          </Box>
        </Menu>
      </Sidebar>
    </Box>
  );
};

export default Sidebar1;
