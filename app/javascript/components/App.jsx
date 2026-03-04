import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { searchListings } from "../api/search";


const App = () => {
    const [startDate, setStartDate] = React.useState("");
    const [endDate, setEndDate] = React.useState("");



    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const results = await searchListings({
                start_date: startDate,
                end_date: endDate
            });
            console.log(results);
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <Grid alignContent='center' height='100vh'>
            <Container height='100vh'>
                <Grid display='flex' justifyContent='center'>
                    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 16 }}>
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
                        <Button variant='outlined' type={"submit"}>Search</Button>
                    </form>
                </Grid>
            </Container>
        </Grid>
    )
};

export default App;