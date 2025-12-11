import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useFetchUsers } from "@/services/user";
import { Globe, Mail, Phone } from "lucide-react";

function UsersList() {
  const { isLoading, data: users } = useFetchUsers();

  console.log(isLoading, users);
  return (
    <div className="pl-2 bg-amber-100">
      <h1 className="font-bold p-3 text-2xl text-center">Posts list</h1>
      <ul>
        {isLoading ? (
          <Button className="" disabled size="sm">
            <Spinner />
            Loading...
          </Button>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
              >
                <div className="px-6 p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 truncate">
                    {user.name}
                  </h3>
                  <div>
                    <div className="flex gap-2">
                      <Phone />
                      <span>{user.phone}</span>
                    </div>
                    <div className="flex gap-2">
                      <Mail />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex gap-2">
                      <Globe />
                      <span>{user.website}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ul>
    </div>
  );
}

export default UsersList;
