import { Box } from "@mui/material";

import React from "react";
import type { ReactNode } from "react";

import Navbar from "../components/layoutComponents/Navbar";
import Sidebar from "../components/layoutComponents/Sidebar";




export default function MainLayout({
    children,
}: {
    children: ReactNode;
}){
    const [open , setOpen] = React.useState(false);

    const toggleDrawer = () => {
        setOpen((prev) => !prev);
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar toggleDrawer={toggleDrawer} />
            <Sidebar open={open} toggleDrawer={toggleDrawer} />
            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                {children}
            </Box>
        </Box>
    );
}