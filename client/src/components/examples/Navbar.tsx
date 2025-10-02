import { Navbar } from "../Navbar";

export default function NavbarExample() {
  return (
    <div>
      <Navbar username="ArtMaster" friendRequestsCount={3} />
      <div className="p-8 text-center text-muted-foreground">
        Page content would go here
      </div>
    </div>
  );
}
