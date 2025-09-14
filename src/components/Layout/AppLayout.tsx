import React from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import Sidebar from './Sidebar';
import ChatArea from '../Chat/ChatArea';
import theme from '../../theme';

const AppLayout: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#fafafa' }}>
        <Sidebar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflow: 'hidden',
          }}
        >
          <ChatArea />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default AppLayout;