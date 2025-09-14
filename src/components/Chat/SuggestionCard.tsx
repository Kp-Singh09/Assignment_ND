import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { SuggestionCard as SuggestionCardType } from '../../types';
import { useChatStore } from '../../store/ChatStore';
import { AutoAwesome } from '@mui/icons-material';

interface SuggestionCardProps {
  suggestion: SuggestionCardType;
}

const SuggestionCard: React.FC<SuggestionCardProps> = ({ suggestion }) => {
  const { currentChatId, createNewChat, addMessage, setLoading } = useChatStore();

  const handleClick = async () => {
    let chatId = currentChatId;

    if (!chatId) {
      createNewChat();
      chatId = useChatStore.getState().currentChatId;
    }

    if (chatId) {
      addMessage(chatId, suggestion.title, 'user');
      setLoading(true);

      setTimeout(() => {
        addMessage(
          chatId!,
          "I'd be happy to help with that! Here is a placeholder response.",
          'assistant'
        );
        setLoading(false);
      }, 1500);
    }
  };

  return (
     <Card
      sx={{
        cursor: 'pointer',
        borderRadius: 3,
        p: 1,
        height: '100%',
        minHeight: 180,
        background: 'linear-gradient(135deg, #f8f0f9ff, #d5e3f2ff)',
        boxShadow: '0 2px 6px #0000000d',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
          '& .icon-container': {
            backgroundColor: 'primary.main',
          },
          '& .icon': {
            color: 'white',
          }
        },
      }}
      onClick={handleClick}
    >
      <CardContent sx={{ p: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box
          className="icon-container"
          sx={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 2,
            transition: 'background-color 0.2s ease-in-out',
          }}
        >
          <AutoAwesome className="icon" sx={{ fontSize: '1.2rem', color: 'primary.main', transition: 'color 0.2s ease-in-out' }} />
        </Box>

        <Typography
          variant="body1"
          fontWeight="500"
          sx={{
            lineHeight: 1.4,
            fontSize: '0.9rem', 
            color: 'text.primary',
            marginTop: 'auto', 
          }}
        >
          {suggestion.title}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SuggestionCard;