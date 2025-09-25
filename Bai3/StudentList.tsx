import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../redux/studentSlice";
import { RootState, AppDispatch } from "../redux/store";
import { Card, CardContent, Typography, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const StudentList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { list, loading } = useSelector((state: RootState) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-2 gap-4">
      {list.map((student: any) => (
        <Card key={student.id} className="flex justify-between items-center">
          <CardContent>
            <Typography variant="h6">{student.name}</Typography>
            <Typography>Age: {student.age}</Typography>
            <Typography>Grade: {student.grade}</Typography>
          </CardContent>
          <div>
            <IconButton>
              <EditIcon />
            </IconButton>
            <IconButton>
              <DeleteIcon />
            </IconButton>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default StudentList;
