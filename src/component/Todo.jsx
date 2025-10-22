import React from 'react'
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';



/**
* @author
* @function Todo
**/

export const Todo = (props) => {
  return(
    <div className='d-flex flex-direction '>
        <Alert variant={"primary"}>
            {props.task}
        </Alert>
        <Button variant="danger" onClick={
            () => props.onDelete(props.task)
        }>x</Button>
    </div>
   )
  }
