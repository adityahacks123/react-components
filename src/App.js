import React, { useState } from 'react';
import styled from 'styled-components';
import InputField from './components/InputField';

const AppContainer = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  background: ${props => props.theme === 'dark' ? '#111827' : '#f9fafb'};
  color: ${props => props.theme === 'dark' ? '#f9fafb' : '#111827'};
  transition: all 0.3s ease;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 10px;
  color: ${props => props.theme === 'dark' ? '#f9fafb' : '#111827'};
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme === 'dark' ? '#9ca3af' : '#6b7280'};
  margin-bottom: 20px;
`;

const ThemeToggle = styled.button`
  background: ${props => props.theme === 'dark' ? '#374151' : '#ffffff'};
  color: ${props => props.theme === 'dark' ? '#f9fafb' : '#111827'};
  border: 2px solid ${props => props.theme === 'dark' ? '#4b5563' : '#d1d5db'};
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.theme === 'dark' ? '#4b5563' : '#f3f4f6'};
  }
`;

const DemoSection = styled.section`
  max-width: 800px;
  margin: 0 auto 40px;
  padding: 30px;
  background: ${props => props.theme === 'dark' ? '#1f2937' : '#ffffff'};
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: ${props => props.theme === 'dark' ? '#f9fafb' : '#111827'};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Label = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: ${props => props.theme === 'dark' ? '#9ca3af' : '#6b7280'};
`;

function App() {
  const [theme, setTheme] = useState('light');
  const [formData, setFormData] = useState({
    basic: '',
    email: '',
    password: '',
    search: '',
    disabled: 'Disabled input',
    invalid: 'Invalid input',
    loading: 'Loading...'
  });

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AppContainer theme={theme}>
      <Header>
        <Title theme={theme}>React InputField Component</Title>
        <Subtitle theme={theme}>
          A flexible input component with validation states, variants, sizes, and theme support
        </Subtitle>
        <ThemeToggle theme={theme} onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
        </ThemeToggle>
      </Header>

      {/* Basic Inputs */}
      <DemoSection theme={theme}>
        <SectionTitle theme={theme}>Basic Inputs</SectionTitle>
        <Grid>
          <InputGroup>
            <Label theme={theme}>Basic Input (Outlined)</Label>
            <InputField
              placeholder="Enter your name"
              value={formData.basic}
              onChange={handleInputChange('basic')}
              theme={theme}
              variant="outlined"
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Email Input (Filled)</Label>
            <InputField
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange('email')}
              theme={theme}
              variant="filled"
              helperText="We'll never share your email"
            />
          </InputGroup>
        </Grid>
      </DemoSection>

      {/* Password Input */}
      <DemoSection theme={theme}>
        <SectionTitle theme={theme}>Password Input</SectionTitle>
        <Grid>
          <InputGroup>
            <Label theme={theme}>Password with Toggle</Label>
            <InputField
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange('password')}
              theme={theme}
              showPasswordToggle={true}
              helperText="Must be at least 8 characters"
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Search with Clear Button</Label>
            <InputField
              type="text"
              placeholder="Search..."
              value={formData.search}
              onChange={handleInputChange('search')}
              theme={theme}
              showClearButton={true}
              variant="ghost"
            />
          </InputGroup>
        </Grid>
      </DemoSection>

      {/* Input States */}
      <DemoSection theme={theme}>
        <SectionTitle theme={theme}>Input States</SectionTitle>
        <Grid>
          <InputGroup>
            <Label theme={theme}>Disabled Input</Label>
            <InputField
              value={formData.disabled}
              onChange={handleInputChange('disabled')}
              theme={theme}
              disabled={true}
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Invalid Input</Label>
            <InputField
              value={formData.invalid}
              onChange={handleInputChange('invalid')}
              theme={theme}
              invalid={true}
              errorMessage="This field is required"
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Loading Input</Label>
            <InputField
              value={formData.loading}
              onChange={handleInputChange('loading')}
              theme={theme}
              loading={true}
            />
          </InputGroup>
        </Grid>
      </DemoSection>

      {/* Input Sizes */}
      <DemoSection theme={theme}>
        <SectionTitle theme={theme}>Input Sizes</SectionTitle>
        <Grid>
          <InputGroup>
            <Label theme={theme}>Small Size</Label>
            <InputField
              placeholder="Small input"
              theme={theme}
              size="small"
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Medium Size (Default)</Label>
            <InputField
              placeholder="Medium input"
              theme={theme}
              size="medium"
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Large Size</Label>
            <InputField
              placeholder="Large input"
              theme={theme}
              size="large"
            />
          </InputGroup>
        </Grid>
      </DemoSection>

      {/* Input Variants */}
      <DemoSection theme={theme}>
        <SectionTitle theme={theme}>Input Variants</SectionTitle>
        <Grid>
          <InputGroup>
            <Label theme={theme}>Outlined Variant</Label>
            <InputField
              placeholder="Outlined input"
              theme={theme}
              variant="outlined"
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Filled Variant</Label>
            <InputField
              placeholder="Filled input"
              theme={theme}
              variant="filled"
            />
          </InputGroup>
          
          <InputGroup>
            <Label theme={theme}>Ghost Variant</Label>
            <InputField
              placeholder="Ghost input"
              theme={theme}
              variant="ghost"
            />
          </InputGroup>
        </Grid>
      </DemoSection>
    </AppContainer>
  );
}

export default App;
