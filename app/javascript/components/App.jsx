import React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

const App = () => {
    return (
        <div>
            <h1>Hello React</h1>
            <TextField id="outlined-basic" label="Outlined" variant="outlined" />
            <Button>Hello Button</Button>
        </div>
    )
};

export default App;