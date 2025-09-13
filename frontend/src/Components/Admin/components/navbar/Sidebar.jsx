import React from "react";
import { useState } from "react";
import { Menu, MenuItem, Sidebar } from "react-pro-sidebar";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import { tokens } from "../../theme";
import {
  AddModerator,
  DomainAdd,
  FireTruck,
  Group,
  Message,
  PersonAdd,
  MenuOutlined,
  Task,
} from "@mui/icons-material";

const Item = ({ title, to, icon, selected, setSelected }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <MenuItem
      active={selected === title}
      style={{
        color: colors.grey[100],
      }}
      onClick={() => setSelected(title)}
      icon={icon}
      className={selected === title ? "active" : ""}
      component={<Link to={to} />}>
      <Typography variant="subtitle1">{title}</Typography>
    </MenuItem>
  );
};

const Sidebar1 = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Dashboard");

  return (
    <Box
      sx={{
        minHeight: "100vh",
      }}>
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
                <Typography variant="h3" color={colors.grey[100]}>
                  admin
                </Typography>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlined />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <Item
              title="Doctors"
              to="/"
              icon={<AddModerator />}
              selected={selected}
              setSelected={setSelected}
            />

            <Item
              title="Users"
              to="/Users"
              icon={<Group />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Appointments"
              to="/appointments"
              icon={<Task />}
              selected={selected}
              setSelected={setSelected}
            />
            {/* <Item
              title="Enqiry"
              to="/Enquery"
              icon={<DomainAdd />}
              selected={selected}
              setSelected={setSelected}
            /> */}

            <Item
              title="Ambulance Service"
              to="/ambulance"
              icon={<FireTruck />}
              selected={selected}
              setSelected={setSelected}
            />

            <Item
              title="Add Doctor"
              to="/AddDoctor"
              icon={<PersonAdd />}
              selected={selected}
              setSelected={setSelected}
            />
            {/* <Item
              title="Chat"
              to="/chat"
              icon={<Message />}
              selected={selected}
              setSelected={setSelected}
            /> */}
          </Box>
        </Menu>
      </Sidebar>
    </Box>
  );
};

export default Sidebar1;
