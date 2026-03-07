import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import CssBaseline from '@mui/material/CssBaseline';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { searchListings } from "../api/search";

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
    },
});

const App = () => {
    const [startDate, setStartDate] = React.useState("");
    const [endDate, setEndDate] = React.useState("");
    const [guests, setGuests] = React.useState("");
    const [city, setCity] = React.useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const results = await searchListings({
                start_date: startDate,
                end_date: endDate,
                guests: guests,
                city: city
            });
            console.log(results);
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <ThemeProvider theme={darkTheme}>
        <CssBaseline />
            <Grid alignContent='center' height='100vh'>
                <Container height='100vh'>
                    <Grid display='flex' justifyContent='center'>
                        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 16 }}>
                            <Stack flexDirection='column' spacing={2}>
                                <Stack spacing={2} direction="row">
                                    <TextField
                                        id="outlined-basic"
                                        label="Start Date"
                                        variant="outlined"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                    />
                                    <TextField
                                        id="outlined-basic"
                                        label="End Date"
                                        variant="outlined"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                    />
                                </Stack>
                                <Stack spacing={2} direction="row">
                                    <TextField
                                        id="outlined-basic"
                                        label="Guests"
                                        variant="outlined"
                                        value={guests}
                                        onChange={(e) => setGuests(e.target.value)}
                                    />
                                    <TextField
                                        id="outlined-basic"
                                        label="City"
                                        variant="outlined"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                    />
                                </Stack>
                                <Button variant='outlined' type={"submit"}>Search</Button>
                            </Stack>
                        </form>
                    </Grid>
                </Container>
            </Grid>
        </ThemeProvider>
    )
};

export default App;