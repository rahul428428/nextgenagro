import React from "react";
import { Container, Grid, Typography, List, ListItem, Box } from "@mui/material";

export const About = (props) => {
  return (
    <Box id="about" py={6}>
      <Container>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <img
              src="img/about.png"
              alt="About Us"
              style={{ width: "100%", maxWidth: "350px", height: "auto" }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="h4" gutterBottom>
                About Us
              </Typography>
              <Typography variant="body1" paragraph>
                {props.data ? props.data.paragraph : "loading..."}
              </Typography>
              <Typography variant="h5" gutterBottom>
                Why Choose Us?
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <List>
                    {props.data
                      ? props.data.Why.map((d, i) => (
                          <ListItem key={`${d}-${i}`}>{d}</ListItem>
                        ))
                      : "loading..."}
                  </List>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <List>
                    {props.data
                      ? props.data.Why2.map((d, i) => (
                          <ListItem key={`${d}-${i}`}>{d}</ListItem>
                        ))
                      : "loading..."}
                  </List>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
