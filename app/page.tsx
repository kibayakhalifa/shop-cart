import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import React from "react";

const Home = () => {
  return (
    <Container className="p-10 bg-shop_light_bg">
      <h2>This is the Home page</h2>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ad provident
        nihil fugiat alias facere architecto quae omnis asperiores, beatae ipsa,
        pariatur excepturi aspernatur aperiam fugit repudiandae cupiditate, sed
        ea necessitatibus id neque illum quidem cum at? Voluptatibus, ut tempore
        quas deserunt reiciendis, nesciunt nihil repellat aperiam molestiae
        earum, in excepturi!
      </p>
      <Button >Check me Out</Button>
    </Container>
  );
};

export default Home;
